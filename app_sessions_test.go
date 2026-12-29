package main

import (
	"encoding/json"
	"reflect"
	"testing"
	"time"

	"github.com/neper-stars/astrum/api"
)

// The deadline of a session goes to the frontend with its date in local time
func TestSessionInfoDeadline(t *testing.T) {
	due := time.Date(2026, 12, 30, 17, 5, 0, 0, time.UTC)
	for _, tt := range []struct {
		name, body string
		expected   *DeadlineInfo
	}{
		{"none", `{"id": "a", "name": "ring"}`, nil},
		{"not_started", `{"name": "ring", "deadline": {"minutes": 90}}`, &DeadlineInfo{Minutes: 90}},
		{
			"missed",
			`{"name": "ring", "deadline": {"minutes": 1440, "replace_missing": true, "missed": true, "due_at": "2026-12-30T17:05:00Z"}}`,
			&DeadlineInfo{Minutes: 1440, ReplaceMissing: true, Missed: true, DueAt: due.Local().Format("2006-01-02 15:04")},
		},
	} {
		t.Run(tt.name, func(t *testing.T) {
			var session api.Session
			if err := json.Unmarshal([]byte(tt.body), &session); err != nil {
				t.Fatal(err)
			}
			if got := sessionInfo(&session).Deadline; !reflect.DeepEqual(got, tt.expected) {
				t.Errorf("got %+v, expected %+v", got, tt.expected)
			}
		})
	}
}
