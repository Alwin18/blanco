package handlers

import (
	"blanco/backend/models"
	"blanco/backend/services"
)

type ColumnHandler struct {
	columnService *services.ColumnService
}

func NewColumnHandler() *ColumnHandler {
	return &ColumnHandler{
		columnService: services.NewColumnService(),
	}
}

// CreateColumn creates a new column
func (h *ColumnHandler) CreateColumn(name string, projectID uint, position int) (*models.Column, error) {
	column, err := h.columnService.CreateColumn(name, projectID, position)
	if err != nil {
		return nil, err
	}
	return column, nil
}

// GetColumn gets a column by ID
func (h *ColumnHandler) GetColumn(id uint) (*models.Column, error) {
	return h.columnService.GetColumn(id)
}

// GetAllColumns gets all columns
func (h *ColumnHandler) GetAllColumns(projectID uint) ([]models.Column, error) {
	return h.columnService.GetAllColumns(projectID)
}

// UpdateColumn updates a column
func (h *ColumnHandler) UpdateColumn(id uint, name string) (*models.Column, error) {
	column, err := h.columnService.UpdateColumn(id, name)
	if err != nil {
		return nil, err
	}
	return column, nil
}

// DeleteColumn deletes a column
func (h *ColumnHandler) DeleteColumn(id uint) error {
	err := h.columnService.DeleteColumn(id)
	if err != nil {
		return err
	}
	return nil
}
