package services

import (
	"blanco/backend/config"
	"blanco/backend/models"
	"fmt"
)

type TaskService struct{}

func NewTaskService() *TaskService {
	return &TaskService{}
}

func (s *TaskService) GetAllTasks(projectId uint) ([]models.Task, error) {
	var tasks []models.Task
	if err := config.GetDB().Where("project_id = ?", projectId).Find(&tasks).Error; err != nil {
		return nil, fmt.Errorf("failed to get tasks: %w", err)
	}
	return tasks, nil
}

func (s *TaskService) CreateTask(projectId uint, columnId uint, task *models.Task) error {
	if err := config.GetDB().Create(task).Error; err != nil {
		return fmt.Errorf("failed to create task: %w", err)
	}
	return nil
}

func (s *TaskService) UpdateTask(projectId uint, columnId uint, taskId uint, task *models.Task) error {
	if err := config.GetDB().Save(task).Error; err != nil {
		return fmt.Errorf("failed to update task: %w", err)
	}
	return nil
}

func (s *TaskService) DeleteTask(projectId uint, columnId uint, taskId uint) error {
	if err := config.GetDB().Delete(&models.Task{}, taskId).Error; err != nil {
		return fmt.Errorf("failed to delete task: %w", err)
	}
	return nil
}
