package api

import (
	"context"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
)

// ErrNoGameClient is returned when the server does not have the game client
var ErrNoGameClient = errors.New("this server does not have the game client")

// PlayURL returns the page of the server that plays the turns of a session.
// The page has no token: it asks the window that shows it.
func (c *Client) PlayURL(ctx context.Context, sessionID string) (string, error) {
	page := c.BaseURL + "/play/"
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, page, nil)
	if err != nil {
		return "", fmt.Errorf("failed to create request: %w", err)
	}
	resp, err := c.HTTPClient.Do(req)
	if err != nil {
		return "", fmt.Errorf("request failed: %w", err)
	}
	defer func() { _ = resp.Body.Close() }()
	_, _ = io.Copy(io.Discard, resp.Body)
	if resp.StatusCode != http.StatusOK {
		return "", ErrNoGameClient
	}
	return page + "?" + url.Values{"session": {sessionID}}.Encode(), nil
}
