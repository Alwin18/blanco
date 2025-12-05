package services

import (
	"blanco/backend/config"
	"blanco/backend/models"
	"fmt"
	"time"

	"github.com/google/uuid"
)

type SessionService struct{}

// NewSessionService creates a new SessionService
func NewSessionService() *SessionService {
	return &SessionService{}
}

// CreateSession creates a new session for a user
// Session expires in 30 days by default
func (s *SessionService) CreateSession(userID uint) (*models.Session, error) {
	// Generate unique session token
	token := uuid.New().String()

	// Set expiry to 30 days from now
	expiresAt := time.Now().Add(30 * 24 * time.Hour)

	session := &models.Session{
		Token:     token,
		UserID:    userID,
		ExpiresAt: expiresAt,
	}

	if err := config.GetDB().Create(session).Error; err != nil {
		return nil, fmt.Errorf("failed to create session: %w", err)
	}

	return session, nil
}

// ValidateSession validates a session token and returns the associated user
func (s *SessionService) ValidateSession(token string) (*models.User, error) {
	var session models.Session

	// Find session by token and preload user
	if err := config.GetDB().Preload("User").Where("token = ?", token).First(&session).Error; err != nil {
		return nil, fmt.Errorf("invalid session token")
	}

	// Check if session has expired
	if time.Now().After(session.ExpiresAt) {
		// Delete expired session
		config.GetDB().Delete(&session)
		return nil, fmt.Errorf("session has expired")
	}

	// Check if user is still active
	if !session.User.IsActive {
		return nil, fmt.Errorf("user account is inactive")
	}

	return &session.User, nil
}

// DeleteSession deletes a session by token (used for logout)
func (s *SessionService) DeleteSession(token string) error {
	result := config.GetDB().Where("token = ?", token).Delete(&models.Session{})

	if result.Error != nil {
		return fmt.Errorf("failed to delete session: %w", result.Error)
	}

	if result.RowsAffected == 0 {
		return fmt.Errorf("session not found")
	}

	return nil
}

// DeleteUserSessions deletes all sessions for a specific user
func (s *SessionService) DeleteUserSessions(userID uint) error {
	if err := config.GetDB().Where("user_id = ?", userID).Delete(&models.Session{}).Error; err != nil {
		return fmt.Errorf("failed to delete user sessions: %w", err)
	}
	return nil
}

// CleanupExpiredSessions deletes all expired sessions from database
func (s *SessionService) CleanupExpiredSessions() error {
	result := config.GetDB().Where("expires_at < ?", time.Now()).Delete(&models.Session{})

	if result.Error != nil {
		return fmt.Errorf("failed to cleanup expired sessions: %w", result.Error)
	}

	// Log number of sessions deleted
	fmt.Printf("Cleaned up %d expired sessions\n", result.RowsAffected)
	return nil
}

// ExtendSession extends the expiry of a session by 30 days
func (s *SessionService) ExtendSession(token string) error {
	newExpiry := time.Now().Add(30 * 24 * time.Hour)

	result := config.GetDB().Model(&models.Session{}).
		Where("token = ?", token).
		Update("expires_at", newExpiry)

	if result.Error != nil {
		return fmt.Errorf("failed to extend session: %w", result.Error)
	}

	if result.RowsAffected == 0 {
		return fmt.Errorf("session not found")
	}

	return nil
}
