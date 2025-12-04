package handlers

import (
	"blanco/backend/models"
	"blanco/backend/services"
	"fmt"
)

type ProjectHandler struct {
	projectService *services.ProjectService
}

func NewProjectHandler() *ProjectHandler {
	return &ProjectHandler{
		projectService: services.NewProjectService(),
	}
}

// CreateProject creates a new project
func (h *ProjectHandler) CreateProject(name, description string) (string, error) {
	user, err := h.projectService.CreateProject(name, description)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("Project created: %s (ID: %d)", user.Name, user.ID), nil
}

// GetProject gets a project by ID
func (h *ProjectHandler) GetProject(id uint) (*models.Project, error) {
	return h.projectService.GetProject(id)
}

// GetAllProjects gets all projects
func (h *ProjectHandler) GetAllProjects() ([]models.Project, error) {
	return h.projectService.GetAllProjects()
}

// UpdateProject updates a project
func (h *ProjectHandler) UpdateProject(id uint, name, description string) (string, error) {
	user, err := h.projectService.UpdateProject(id, name, description)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("Project updated: %s (ID: %d)", user.Name, user.ID), nil
}

// DeleteProject deletes a project
func (h *ProjectHandler) DeleteProject(id uint) (string, error) {
	err := h.projectService.DeleteProject(id)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("Project deleted (ID: %d)", id), nil
}
