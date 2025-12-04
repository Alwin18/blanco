package services

import (
	"blanco/backend/config"
	"blanco/backend/models"
	"fmt"
)

type UserService struct{}

// NewUserService creates a new UserService
func NewUserService() *UserService {
	return &UserService{}
}

// CreateUser creates a new user
func (s *UserService) CreateUser(name, email string) (*models.User, error) {
	user := &models.User{
		Name:  name,
		Email: email,
	}

	if err := config.GetDB().Create(user).Error; err != nil {
		return nil, fmt.Errorf("failed to create user: %w", err)
	}

	return user, nil
}

// GetUserByID retrieves a user by ID
func (s *UserService) GetUserByID(id uint) (*models.User, error) {
	var user models.User
	if err := config.GetDB().First(&user, id).Error; err != nil {
		return nil, fmt.Errorf("user not found: %w", err)
	}
	return &user, nil
}

// GetAllUsers retrieves all users
func (s *UserService) GetAllUsers() ([]models.User, error) {
	var users []models.User
	if err := config.GetDB().Find(&users).Error; err != nil {
		return nil, fmt.Errorf("failed to get users: %w", err)
	}
	return users, nil
}

// UpdateUser updates a user
func (s *UserService) UpdateUser(id uint, name, email string) (*models.User, error) {
	var user models.User
	if err := config.GetDB().First(&user, id).Error; err != nil {
		return nil, fmt.Errorf("user not found: %w", err)
	}

	user.Name = name
	user.Email = email

	if err := config.GetDB().Save(&user).Error; err != nil {
		return nil, fmt.Errorf("failed to update user: %w", err)
	}

	return &user, nil
}

// DeleteUser deletes a user (soft delete)
func (s *UserService) DeleteUser(id uint) error {
	if err := config.GetDB().Delete(&models.User{}, id).Error; err != nil {
		return fmt.Errorf("failed to delete user: %w", err)
	}
	return nil
}
