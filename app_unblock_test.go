package main

import (
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"testing"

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
	case "GET /api/v1/sessions/ring/files":
		_, _ = w.Write([]byte(`{"year":2400}`))
	case "PUT /api/v1/sessions/ring/turn/2400":
		f.uploads = append(f.uploads, string(body))
		f.submitted = true
		_, _ = w.Write([]byte(`{}`))
	case "GET /api/v1/sessions/ring/turn/2400/failure":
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
