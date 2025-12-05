package handlers

import (
	"blanco/backend/models"
	"blanco/backend/services"
	"fmt"
)

// LoginResponse represents the response after successful login
type LoginResponse struct {
	User         *models.User `json:"user"`
	SessionToken string       `json:"sessionToken"`
	Message      string       `json:"message"`
}

type AuthHandler struct {
	authService    *services.AuthService
	sessionService *services.SessionService
}

// NewAuthHandler creates a new AuthHandler
func NewAuthHandler() *AuthHandler {
	return &AuthHandler{
		authService:    services.NewAuthService(),
		sessionService: services.NewSessionService(),
	}
}

// Register creates a new user account
func (h *AuthHandler) Register(name, email, password string) (string, error) {
	if name == "" || email == "" || password == "" {
		return "", fmt.Errorf("all fields are required")
	}

	if len(password) < 6 {
		return "", fmt.Errorf("password must be at least 6 characters")
	}

	user, err := h.authService.Register(name, email, password)
	if err != nil {
		return "", err
	}

	return fmt.Sprintf("User registered successfully! Welcome, %s", user.Name), nil
}

// Login authenticates a user and creates a session
func (h *AuthHandler) Login(email, password string) (*LoginResponse, error) {
	if email == "" || password == "" {
		return nil, fmt.Errorf("email and password are required")
	}

	user, err := h.authService.Login(email, password)
	if err != nil {
		return nil, err
	}

	// Create session for the user
	session, err := h.sessionService.CreateSession(user.ID)
	if err != nil {
		return nil, fmt.Errorf("failed to create session: %w", err)
	}

	return &LoginResponse{
		User:         user,
		SessionToken: session.Token,
		Message:      fmt.Sprintf("Welcome back, %s!", user.Name),
	}, nil
}

// ValidateSession validates a session token and returns the user
func (h *AuthHandler) ValidateSession(token string) (*models.User, error) {
	if token == "" {
		return nil, fmt.Errorf("session token is required")
	}

	user, err := h.sessionService.ValidateSession(token)
	if err != nil {
		return nil, err
	}

	return user, nil
}

// Logout deletes the session
func (h *AuthHandler) Logout(token string) (string, error) {
	if token == "" {
		return "", fmt.Errorf("session token is required")
	}

	// Get user before deleting session for the goodbye message
	user, err := h.sessionService.ValidateSession(token)
	if err != nil {
		// Session already invalid or expired
		return "Logged out successfully", nil
	}

	// Delete the session
	if err := h.sessionService.DeleteSession(token); err != nil {
		return "", fmt.Errorf("failed to logout: %w", err)
	}

	return fmt.Sprintf("Goodbye, %s!", user.Name), nil
}

// GetCurrentUser returns the user for a given session token
func (h *AuthHandler) GetCurrentUser(token string) (*models.User, error) {
	if token == "" {
		return nil, fmt.Errorf("session token is required")
	}

	return h.sessionService.ValidateSession(token)
}

// IsAuthenticated checks if a session token is valid
func (h *AuthHandler) IsAuthenticated(token string) bool {
	if token == "" {
		return false
	}

	_, err := h.sessionService.ValidateSession(token)
	return err == nil
}
