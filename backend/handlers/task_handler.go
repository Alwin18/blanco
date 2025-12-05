package handlers

import (
	"blanco/backend/models"
	"blanco/backend/services"
)

type TaskHandler struct {
	taskService *services.TaskService
}

func NewTaskHandler() *TaskHandler {
	return &TaskHandler{
		taskService: services.NewTaskService(),
	}
}

// GetAllTasks gets all tasks for a project
func (h *TaskHandler) GetAllTasks(projectId uint) ([]models.Task, error) {
	return h.taskService.GetAllTasks(projectId)
}

// CreateTask creates a new task
func (h *TaskHandler) CreateTask(projectId uint, columnId uint, task *models.Task) error {
	return h.taskService.CreateTask(projectId, columnId, task)
}

// UpdateTask updates a task
func (h *TaskHandler) UpdateTask(projectId uint, columnId uint, taskId uint, task *models.Task) error {
	return h.taskService.UpdateTask(projectId, columnId, taskId, task)
}

// DeleteTask deletes a task
func (h *TaskHandler) DeleteTask(projectId uint, columnId uint, taskId uint) error {
	return h.taskService.DeleteTask(projectId, columnId, taskId)
}
