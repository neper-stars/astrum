package api

import (
	"time"

	"github.com/neper-stars/astrum/api/models"
)

// Type aliases for generated models - allows using api.X instead of models.X
type (
	UserProfile           = models.UserProfile
	Session               = models.Session
	TurnDeadline          = models.TurnDeadline
	SessionPlayer         = models.SessionPlayer
	Invitation            = models.Invitation
	SessionPlayerRace     = models.SessionPlayerRace
	Race                  = models.Race
	TurnFiles             = models.TurnFiles
	PlayerTurn            = models.PlayerTurn
	Ruleset               = models.Ruleset
	SessionFiles          = models.SessionFiles
	PlayerOrder           = models.PlayerOrder
	RegistrationResult    = models.RegistrationResult
	PlayerControlList     = models.PlayerControlList
	PlayerControlStatus   = models.PlayerControlStatus
	SwitchToAIRequest     = models.SwitchToAiRequest
)

// Credentials for authentication
type Credentials struct {
	Nickname string `json:"nickname"`
	APIKey   string `json:"apikey"`
}

// UserInfo represents the current user information
type UserInfo struct {
	User      User   `json:"user"`
	SerialKey string `json:"serial_key,omitempty"`
}

// User represents a user (simplified for auth responses)
type User struct {
	ID       string `json:"id"`
	Nickname string `json:"nickname"`
}

// Order represents a turn order submission
type Order struct {
	B64Data string `json:"b64_data"` // Base64 encoded .xN file
}

// Turn represents a turn file
type Turn struct {
	B64Data string `json:"b64_data"`
}

// PlayerOrderStatus represents the order submission status for a player
type PlayerOrderStatus struct {
	PlayerOrder int    `json:"player_order"` // 0-15
	Nickname    string `json:"nickname"`
	IsBot       bool   `json:"is_bot"`
	Submitted   bool   `json:"submitted"`
	// Kind of AI that plays instead of a human, nil when nobody replaces them
	AIControlType *string `json:"ai_control_type,omitempty"`
}

// TurnFailure tells why a turn could not be generated (session managers only)
type TurnFailure struct {
	Year     int           `json:"year"`
	Summary  string        `json:"summary"`
	Attempts []TurnAttempt `json:"attempts"`
}

// TurnAttempt is what happened when the server generated the turn with some orders
type TurnAttempt struct {
	Orders        string `json:"orders"`       // "all_orders", "no_orders" or "one_player"
	PlayerOrder   *int   `json:"player_order"` // 0-15, only with "one_player"
	Nickname      string `json:"nickname"`
	Result        string `json:"result"`         // "passing" or "blocking"
	EngineMessage string `json:"engine_message"` // Text of the window Stars! was showing, if any
	Error         string `json:"error"`          // Other reason of the failure
	Screenshot    string `json:"screenshot"`     // Base64 encoded PNG file
}

// FileAccess is a download of the files of all players by a manager during the game
type FileAccess struct {
	UserProfileID string    `json:"user_profile_id"`
	Nickname      string    `json:"nickname"`
	Year          int       `json:"year"`
	AllYears      bool      `json:"all_years"` // The files of the previous years too
	CreatedAt     time.Time `json:"created_at"`
}

// TurnUnblockRequest tells how to unblock a turn that could not be generated
type TurnUnblockRequest struct {
	DiscardOrders []int `json:"discard_orders"` // Players (0-15) who have to submit new orders
}

// ConnectionState represents the current connection state
type ConnectionState struct {
	Status      string    // "connected", "disconnected", "connecting", "error"
	LastError   error     // Last error if any
	UserInfo    *UserInfo // User info from server
	ConnectedAt time.Time // When connection was established
}

// Notification type constants - aliases to generated constants in api/async
const (
	NotificationTypeSession             = "session"
	NotificationTypeInvitation          = "invitation"
	NotificationTypeRace                = "race"
	NotificationTypeRuleset             = "ruleset"
	NotificationTypeSessionPlayerRace   = "session_player_race"
	NotificationTypeSessionTurn         = "session_turn"
	NotificationTypeOrderStatus         = "order_status"
	NotificationTypePendingRegistration = "pending_registration"
	NotificationTypePlayerControl       = "player_control"
	NotificationTypeTurnFailure         = "turn_failure"
	NotificationTypeFileAccess          = "file_access"
)
