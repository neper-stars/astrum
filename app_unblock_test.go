package main

import (
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"

	"github.com/neper-stars/astrum/api"
	"github.com/neper-stars/astrum/database"
	"github.com/neper-stars/astrum/lib/auth"
	"github.com/neper-stars/astrum/lib/filehash"
	"github.com/neper-stars/astrum/lib/logger"
)

// fakeNeper is a server with one session, where the user is the second player
type fakeNeper struct {
	submitted bool     // the server has orders from the user
	uploads   []string // orders received
	failure   string   // report of the turn failure, if any
	unblock   string   // last unblock request
	notPlayer bool     // the user has no turn files
	accesses  int      // downloads of the files of all players: they are informed each time

	gameClient bool // the server has /play/
}

func (f *fakeNeper) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	notFound := func() {
		w.WriteHeader(http.StatusNotFound)
		_, _ = w.Write([]byte(`{"message":"not found"}`)) // Neper does not give the code here
	}
	body, _ := io.ReadAll(r.Body)
	switch r.Method + " " + r.URL.Path {
	case "POST /api/v1/auth/authenticate":
		_, _ = w.Write([]byte(`"a token of more than twenty characters"`))
	case "GET /play/":
		f.servePlay(w)
	case "GET /api/v1/auth/userinfo":
		_, _ = w.Write([]byte(`{"user":{"id":"gollumID","nickname":"gollum"}}`))
	case "GET /api/v1/sessions/ring":
		// the first player has no player_order in the JSON: zero is omitted
		_, _ = w.Write([]byte(`{"id":"ring","players":[{"user_profile_id":"gollumID","player_order":1},{"user_profile_id":"merryID"}]}`))
	case "GET /api/v1/sessions/ring/orders/2400":
		_ = json.NewEncoder(w).Encode([]api.PlayerOrderStatus{
			{PlayerOrder: 0, Submitted: !f.submitted},
			{PlayerOrder: 1, Submitted: f.submitted},
		})
	case "GET /api/v1/sessions/ring/turn/latest":
		if f.notPlayer {
			w.WriteHeader(http.StatusForbidden)
			return
		}
		_, _ = w.Write([]byte(`{"year":2400}`))
	case "GET /api/v1/sessions/ring/file_accesses":
		_, _ = w.Write([]byte(`[{"id":"2","user_profile_id":"adminID","nickname":"admin","year":2401,"all_years":true,"created_at":"2026-12-24T10:00:00.000Z"},
			{"id":"1","user_profile_id":"merryID","nickname":"merry","year":2400,"created_at":"2026-12-23T10:00:00.000Z"}]`))
	case "GET /api/v1/sessions/ring/files":
		f.accesses++
		_, _ = w.Write([]byte(`{"year":2400}`))
	case "PUT /api/v1/sessions/ring/turn/2400":
		f.uploads = append(f.uploads, string(body))
		f.submitted = true
		_, _ = w.Write([]byte(`{}`))
	case "GET /api/v1/sessions/ring/turn/2400/failure", "GET /api/v1/sessions/ring/turn/latest/failure":
		if f.failure == "" {
			notFound()
			return
		}
		_, _ = w.Write([]byte(f.failure))
	case "POST /api/v1/sessions/ring/turn/2400/unblock":
		f.unblock = string(body)
		w.WriteHeader(http.StatusNoContent)
	default:
		notFound()
	}
}

// newTestApp returns an application connected to the fake server
func newTestApp(t *testing.T, neper *fakeNeper) (*App, string) {
	t.Helper()
	logger.Init(false)
	server := httptest.NewServer(neper)
	t.Cleanup(server.Close)
	db, err := database.Open(t.TempDir())
	require.NoError(t, err)
	t.Cleanup(func() { _ = db.Close() })

	a := NewApp()
	a.shuttingDown = true // no events: there is no window
	a.fileHashTracker, err = filehash.NewTracker(db)
	require.NoError(t, err)
	client := api.NewClient(server.URL)
	mgr := auth.NewManager(client)
	require.NoError(t, mgr.Connect("gollum", "apikey"))
	t.Cleanup(mgr.Disconnect)
	a.clients[server.URL] = client
	a.authManagers[server.URL] = mgr
	return a, server.URL
}

func TestSubmitAgainAfterDiscardedOrders(t *testing.T) {
	neper := &fakeNeper{}
	a, url := newTestApp(t, neper)
	submit := func(content string) error {
		return a.createSubmitHandler(url)(url, "ring", 2400, []byte(content))
	}

	require.NoError(t, submit("blocking"))
	require.Len(t, neper.uploads, 1)
	require.NoError(t, submit("blocking"))
	require.Len(t, neper.uploads, 1, "the same file is uploaded only once")
	require.ErrorContains(t, submit("changed"), "order conflict")
	require.Len(t, neper.uploads, 1, "the server still has our orders")

	neper.submitted = false // a manager discards them
	require.NoError(t, submit("blocking"))
	require.Len(t, neper.uploads, 1, "the orders that were discarded are not sent again")
	require.NoError(t, submit("good"))
	require.Len(t, neper.uploads, 2)
	require.ErrorContains(t, submit("changed"), "order conflict", "the new file is protected too")
}

func TestTurnFailure(t *testing.T) {
	neper := &fakeNeper{}
	a, url := newTestApp(t, neper)

	info, err := a.GetTurnFailure(url, "ring")
	require.NoError(t, err)
	require.Nil(t, info, "the turn is not blocked")
	neper.notPlayer = true
	info, err = a.GetTurnFailure(url, "ring")
	require.NoError(t, err)
	require.Nil(t, info, "the turn is not blocked")

	neper.failure = `{"year":2400,"summary":"Blocking: merry","attempts":[
		{"orders":"no_orders","result":"passing"},
		{"orders":"one_player","player_order":0,"nickname":"merry","result":"blocking","engine_message":"corrupt","screenshot":"UE5H"}]}`
	for _, neper.notPlayer = range []bool{false, true} {
		info, err = a.GetTurnFailure(url, "ring")
		require.NoError(t, err)
		require.NotNil(t, info)
		assert.Equal(t, 2400, info.Year)
		assert.Equal(t, "Blocking: merry", info.Summary)
		require.Len(t, info.Attempts, 2)
		assert.False(t, info.Attempts[0].Blocking)
		assert.Nil(t, info.Attempts[0].PlayerOrder)
		merry := 0
		assert.Equal(t, TurnAttemptInfo{
			Orders: "one_player", PlayerOrder: &merry, Nickname: "merry", Blocking: true,
			EngineMessage: "corrupt", Screenshot: "UE5H",
		}, info.Attempts[1])
	}

	assert.Zero(t, neper.accesses, "players must not be informed when a manager looks at a session")

	require.NoError(t, a.UnblockTurn(url, "ring", 2400, []int{0}))
	assert.JSONEq(t, `{"discard_orders":[0]}`, neper.unblock)
}

func TestFileAccesses(t *testing.T) {
	a, url := newTestApp(t, &fakeNeper{})

	infos, err := a.GetFileAccesses(url, "ring")
	require.NoError(t, err)
	require.Len(t, infos, 2)
	assert.Equal(t, "admin", infos[0].Nickname)
	assert.True(t, infos[0].AllYears)
	assert.Equal(t, 2400, infos[1].Year)
	assert.False(t, infos[1].AllYears)
	assert.Regexp(t, `^2026-12-2\d \d\d:\d\d$`, infos[1].Date)

	access := func(userID string, allYears bool) map[string]interface{} {
		return map[string]interface{}{"user_profile_id": userID, "nickname": "merry", "year": float64(2400), "all_years": allYears}
	}
	assert.Equal(t, "merry downloaded the files of all players for year 2400", a.fileAccessMessage(url, access("merryID", false)))
	assert.Equal(t, "merry downloaded the files of all players, up to year 2400", a.fileAccessMessage(url, access("merryID", true)))
	assert.Empty(t, a.fileAccessMessage(url, access("gollumID", false)), "no message for the user who did it")
}
