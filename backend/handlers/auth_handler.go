package handlers

import (
	"blanco/backend/models"
	"blanco/backend/services"
	"fmt"
)

// LoginResponse represents the response after successful login
type LoginResponse struct {
	User    *models.User `json:"user"`
	Message string       `json:"message"`
}

type AuthHandler struct {
	authService *services.AuthService
	currentUser *models.User // In-memory session (simple approach)
}

// NewAuthHandler creates a new AuthHandler
func NewAuthHandler() *AuthHandler {
	return &AuthHandler{
		authService: services.NewAuthService(),
		currentUser: nil,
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

// Login authenticates a user
func (h *AuthHandler) Login(email, password string) (*LoginResponse, error) {
	if email == "" || password == "" {
		return nil, fmt.Errorf("email and password are required")
	}

	user, err := h.authService.Login(email, password)
	if err != nil {
		return nil, err
	}

	// Set current user (simple in-memory session)
	h.currentUser = user

	return &LoginResponse{
		User:    user,
		Message: fmt.Sprintf("Welcome back, %s!", user.Name),
	}, nil
}

// Logout clears the current session
func (h *AuthHandler) Logout() string {
	if h.currentUser != nil {
		name := h.currentUser.Name
		h.currentUser = nil
		return fmt.Sprintf("Goodbye, %s!", name)
	}
	return "Logged out successfully"
}

// GetCurrentUser returns the currently authenticated user
func (h *AuthHandler) GetCurrentUser() (*models.User, error) {
	if h.currentUser == nil {
		return nil, fmt.Errorf("no user is currently logged in")
	}
	return h.currentUser, nil
}

// IsAuthenticated checks if a user is logged in
func (h *AuthHandler) IsAuthenticated() bool {
	return h.currentUser != nil
}
