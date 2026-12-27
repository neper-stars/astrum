package main

import (
	"fmt"

	"github.com/neper-stars/astrum/api"
	"github.com/neper-stars/astrum/lib/auth"
)

// PlayURL returns the page of the server that plays the turns of a session
func (a *App) PlayURL(serverURL, sessionID string) (string, error) {
	client, mgr, err := a.connected(serverURL)
	if err != nil {
		return "", err
	}
	return client.PlayURL(mgr.GetContext(), sessionID)
}

// PlayToken returns a token for the page that plays the turns. It is only valid a few minutes: the
// page asks for each call. The page never gets the API key.
func (a *App) PlayToken(serverURL string) (string, error) {
	client, _, err := a.connected(serverURL)
	if err != nil {
		return "", err
	}
	if !client.IsTokenValid() {
		return "", fmt.Errorf("not connected to server")
	}
	return client.GetToken(), nil
}

func (a *App) connected(serverURL string) (*api.Client, *auth.Manager, error) {
	a.mu.RLock()
	defer a.mu.RUnlock()
	client, ok := a.clients[serverURL]
	mgr, mgrOk := a.authManagers[serverURL]
	if !ok || !mgrOk || !mgr.IsConnected() {
		return nil, nil, fmt.Errorf("not connected to server")
	}
	return client, mgr, nil
}
