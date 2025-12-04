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
	authHandler *handlers.AuthHandler
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{
		userHandler: handlers.NewUserHandler(),
		authHandler: handlers.NewAuthHandler(),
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

// ============================
// Authentication Methods
// ============================

// Register creates a new user account
func (a *App) Register(name, email, password string) (string, error) {
	return a.authHandler.Register(name, email, password)
}

// Login authenticates a user
func (a *App) Login(email, password string) (*handlers.LoginResponse, error) {
	return a.authHandler.Login(email, password)
}

// Logout logs out the current user
func (a *App) Logout() string {
	return a.authHandler.Logout()
}

// GetCurrentUser returns the currently authenticated user
func (a *App) GetCurrentUser() (*models.User, error) {
	return a.authHandler.GetCurrentUser()
}

// IsAuthenticated checks if a user is currently logged in
func (a *App) IsAuthenticated() bool {
	return a.authHandler.IsAuthenticated()
}
