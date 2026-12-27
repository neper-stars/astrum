package main

import (
	"net/http"
	"testing"

	"github.com/stretchr/testify/require"

	"github.com/neper-stars/astrum/api"
)

func TestPlay(t *testing.T) {
	neper := &fakeNeper{}
	a, url := newTestApp(t, neper)

	_, err := a.PlayURL(url, "ring")
	require.ErrorIs(t, err, api.ErrNoGameClient, "an old server")

	neper.gameClient = true
	page, err := a.PlayURL(url, "the ring&more")
	require.NoError(t, err)
	require.Equal(t, url+"/play/?session=the+ring%26more", page)

	token, err := a.PlayToken(url)
	require.NoError(t, err)
	require.Equal(t, a.clients[url].GetToken(), token)
	require.NotEmpty(t, token)

	_, err = a.PlayURL("http://other.test", "ring")
	require.Error(t, err)
	_, err = a.PlayToken("http://other.test")
	require.Error(t, err)

	a.authManagers[url].Disconnect()
	_, err = a.PlayToken(url)
	require.Error(t, err, "disconnected")
}

func (f *fakeNeper) servePlay(w http.ResponseWriter) {
	if !f.gameClient {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	_, _ = w.Write([]byte("<!DOCTYPE html>"))
}
