package services

import (
	"blanco/backend/config"
	"blanco/backend/models"
)

type ColumnService struct{}

func NewColumnService() *ColumnService {
	return &ColumnService{}
}

func (s *ColumnService) CreateColumn(name string, projectID uint, position int) (*models.Column, error) {
	column := &models.Column{
		Name:      name,
		ProjectID: projectID,
		Position:  position,
	}

	if err := config.GetDB().Create(column).Error; err != nil {
		return nil, err
	}

	return column, nil
}

func (s *ColumnService) GetColumn(id uint) (*models.Column, error) {
	var column models.Column
	if err := config.GetDB().First(&column, id).Error; err != nil {
		return nil, err
	}
	return &column, nil
}

func (s *ColumnService) GetAllColumns(projectID uint) ([]models.Column, error) {
	var columns []models.Column
	if err := config.GetDB().Where("project_id = ?", projectID).Find(&columns).Error; err != nil {
		return nil, err
	}
	return columns, nil
}

func (s *ColumnService) UpdateColumn(id uint, name string) (*models.Column, error) {
	var column models.Column
	if err := config.GetDB().First(&column, id).Error; err != nil {
		return nil, err
	}
	column.Name = name
	if err := config.GetDB().Save(&column).Error; err != nil {
		return nil, err
	}
	return &column, nil
}

func (s *ColumnService) DeleteColumn(id uint) error {
	var column models.Column
	if err := config.GetDB().First(&column, id).Error; err != nil {
		return err
	}
	if err := config.GetDB().Delete(&column).Error; err != nil {
		return err
	}
	return nil
}
