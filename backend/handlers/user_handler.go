package handlers

import (
	"blanco/backend/models"
	"blanco/backend/services"
	"fmt"
)

type UserHandler struct {
	userService *services.UserService
}

// NewUserHandler creates a new UserHandler
func NewUserHandler() *UserHandler {
	return &UserHandler{
		userService: services.NewUserService(),
	}
}

// CreateUser creates a new user
func (h *UserHandler) CreateUser(name, email string) (string, error) {
	user, err := h.userService.CreateUser(name, email)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("User created: %s (ID: %d)", user.Name, user.ID), nil
}

// GetUser gets a user by ID
func (h *UserHandler) GetUser(id uint) (*models.User, error) {
	return h.userService.GetUserByID(id)
}

// GetAllUsers gets all users
func (h *UserHandler) GetAllUsers() ([]models.User, error) {
	return h.userService.GetAllUsers()
}

// UpdateUser updates a user
func (h *UserHandler) UpdateUser(id uint, name, email string) (string, error) {
	user, err := h.userService.UpdateUser(id, name, email)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("User updated: %s (ID: %d)", user.Name, user.ID), nil
}

// DeleteUser deletes a user
func (h *UserHandler) DeleteUser(id uint) (string, error) {
	err := h.userService.DeleteUser(id)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("User deleted (ID: %d)", id), nil
}
