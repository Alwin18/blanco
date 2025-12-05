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
	ctx            context.Context
	userHandler    *handlers.UserHandler
	authHandler    *handlers.AuthHandler
	projectHandler *handlers.ProjectHandler
	columnHandler  *handlers.ColumnHandler
	taskHandler    *handlers.TaskHandler
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{
		userHandler:    handlers.NewUserHandler(),
		authHandler:    handlers.NewAuthHandler(),
		projectHandler: handlers.NewProjectHandler(),
		columnHandler:  handlers.NewColumnHandler(),
		taskHandler:    handlers.NewTaskHandler(),
	}
}

// Startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) Startup(ctx context.Context) {
	a.ctx = ctx
	log.Println("🚀 Starting Blanco application...")

	// Initialize database
	log.Println("📊 Step 1: Database initialization")
	if err := config.InitDatabase(); err != nil {
		log.Fatalf("Failed to initialize database: %v", err)
	}

	// Auto-migrate models
	log.Println("📊 Step 2: Database migration")
	if err := config.AutoMigrate(
		&models.User{},
		&models.Project{},
		&models.Column{},
		&models.Task{},
		&models.Session{}, // Add session model for persistent sessions
	); err != nil {
		log.Fatalf("Failed to migrate database: %v", err)
	}

	log.Println("✅ Blanco application started successfully!")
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

// Login authenticates a user and returns session token
func (a *App) Login(email, password string) (*handlers.LoginResponse, error) {
	return a.authHandler.Login(email, password)
}

// ValidateSession validates a session token and returns the user (for auto-login)
func (a *App) ValidateSession(token string) (*models.User, error) {
	return a.authHandler.ValidateSession(token)
}

// Logout ends the session
func (a *App) Logout(token string) (string, error) {
	return a.authHandler.Logout(token)
}

// GetCurrentUser returns the user for a given session token
func (a *App) GetCurrentUser(token string) (*models.User, error) {
	return a.authHandler.GetCurrentUser(token)
}

// IsAuthenticated checks if a session token is valid
func (a *App) IsAuthenticated(token string) bool {
	return a.authHandler.IsAuthenticated(token)
}

// ============================
// Project Database Methods
// ============================

// CreateProject creates a new project in database
func (a *App) CreateProject(name, description string) (string, error) {
	return a.projectHandler.CreateProject(name, description)
}

// GetProject retrieves a project by ID
func (a *App) GetProject(id uint) (*models.Project, error) {
	return a.projectHandler.GetProject(id)
}

// GetAllProjects retrieves all projects
func (a *App) GetAllProjects() ([]models.Project, error) {
	return a.projectHandler.GetAllProjects()
}

// UpdateProject updates a project
func (a *App) UpdateProject(id uint, name, description string) (string, error) {
	return a.projectHandler.UpdateProject(id, name, description)
}

// DeleteProject deletes a project
func (a *App) DeleteProject(id uint) (string, error) {
	return a.projectHandler.DeleteProject(id)
}

// ============================
// Column Database Methods
// ============================

// CreateColumn creates a new column in database
func (a *App) CreateColumn(name string, projectID uint, position int) (*models.Column, error) {
	return a.columnHandler.CreateColumn(name, projectID, position)
}

// GetColumn retrieves a column by ID
func (a *App) GetColumn(id uint) (*models.Column, error) {
	return a.columnHandler.GetColumn(id)
}

// GetAllColumns retrieves all columns
func (a *App) GetAllColumns(projectID uint) ([]models.Column, error) {
	return a.columnHandler.GetAllColumns(projectID)
}

// UpdateColumn updates a column
func (a *App) UpdateColumn(id uint, name string) (*models.Column, error) {
	return a.columnHandler.UpdateColumn(id, name)
}

// DeleteColumn deletes a column
func (a *App) DeleteColumn(id uint) error {
	return a.columnHandler.DeleteColumn(id)
}

// ============================
// Task Database Methods
// ============================

// GetAllTasks gets all tasks for a project
func (a *App) GetAllTasks(projectId uint) ([]models.Task, error) {
	return a.taskHandler.GetAllTasks(projectId)
}

// CreateTask creates a new task
func (a *App) CreateTask(projectId uint, columnId uint, task *models.Task) error {
	return a.taskHandler.CreateTask(projectId, columnId, task)
}

// UpdateTask updates a task
func (a *App) UpdateTask(task *models.Task) error {
	return a.taskHandler.UpdateTask(task)
}

// DeleteTask deletes a task
func (a *App) DeleteTask(taskId uint) error {
	return a.taskHandler.DeleteTask(taskId)
}
