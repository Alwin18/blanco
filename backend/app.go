package backend

import (
	"blanco/backend/config"
	"blanco/backend/handlers"
	"blanco/backend/models"
	"context"
	"fmt"
	"log"
)

// App struct
type App struct {
	ctx         context.Context
	userHandler *handlers.UserHandler
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{
		userHandler: handlers.NewUserHandler(),
	}
}

// Startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) Startup(ctx context.Context) {
	a.ctx = ctx

	// Initialize database
	if err := config.InitDatabase(); err != nil {
		log.Fatalf("Failed to initialize database: %v", err)
	}

	// Auto-migrate models
	if err := config.AutoMigrate(&models.User{}); err != nil {
		log.Fatalf("Failed to migrate database: %v", err)
	}

	log.Println("Blanco application started successfully!")
}

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}

func (a *App) MyName() string {
	return "Blanco"
}

// ============================
// User Database Methods
// ============================

// CreateUser creates a new user in database
func (a *App) CreateUser(name, email string) (string, error) {
	return a.userHandler.CreateUser(name, email)
}

// GetUser retrieves a user by ID
func (a *App) GetUser(id uint) (*models.User, error) {
	return a.userHandler.GetUser(id)
}

// GetAllUsers retrieves all users
func (a *App) GetAllUsers() ([]models.User, error) {
	return a.userHandler.GetAllUsers()
}

// UpdateUser updates a user
func (a *App) UpdateUser(id uint, name, email string) (string, error) {
	return a.userHandler.UpdateUser(id, name, email)
}

// DeleteUser deletes a user
func (a *App) DeleteUser(id uint) (string, error) {
	return a.userHandler.DeleteUser(id)
}
