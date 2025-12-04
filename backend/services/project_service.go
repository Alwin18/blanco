package services

import (
	"blanco/backend/config"
	"blanco/backend/models"
	"fmt"
	"time"

	"github.com/google/uuid"
)

type ProjectService struct{}

// NewProjectService creates a new ProjectService
func NewProjectService() *ProjectService {
	return &ProjectService{}
}

// CreateProject creates a new project
func (s *ProjectService) CreateProject(name, description string) (*models.Project, error) {
	project := &models.Project{
		Name:        name,
		Description: description,
		Key:         uuid.New().String(),
		CreatedAt:   time.Now(),
		UpdatedAt:   time.Now(),
	}

	if err := config.GetDB().Create(project).Error; err != nil {
		return nil, fmt.Errorf("failed to create project: %w", err)
	}

	return project, nil
}

// GetProject retrieves a project by ID
func (s *ProjectService) GetProject(id uint) (*models.Project, error) {
	var project models.Project
	if err := config.GetDB().First(&project, id).Error; err != nil {
		return nil, fmt.Errorf("project not found: %w", err)
	}
	return &project, nil
}

// GetAllProjects retrieves all projects
func (s *ProjectService) GetAllProjects() ([]models.Project, error) {
	var projects []models.Project
	if err := config.GetDB().Find(&projects).Error; err != nil {
		return nil, fmt.Errorf("failed to get projects: %w", err)
	}
	return projects, nil
}

// UpdateProject updates a project
func (s *ProjectService) UpdateProject(id uint, name, description string) (*models.Project, error) {
	var project models.Project
	if err := config.GetDB().First(&project, id).Error; err != nil {
		return nil, fmt.Errorf("project not found: %w", err)
	}

	project.Name = name
	project.Description = description

	if err := config.GetDB().Save(&project).Error; err != nil {
		return nil, fmt.Errorf("failed to update project: %w", err)
	}

	return &project, nil
}

// DeleteProject deletes a project (soft delete)
func (s *ProjectService) DeleteProject(id uint) error {
	if err := config.GetDB().Delete(&models.Project{}, id).Error; err != nil {
		return fmt.Errorf("failed to delete project: %w", err)
	}
	return nil
}
