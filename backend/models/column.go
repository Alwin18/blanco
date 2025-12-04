package models

import (
	"time"

	"gorm.io/gorm"
)

type Column struct {
	ID        uint           `gorm:"primaryKey" json:"id"`
	ProjectID uint           `gorm:"not null" json:"project_id"`
	Name      string         `gorm:"size:100;not null" json:"name"`
	Position  int            `gorm:"not null" json:"position"`
	CreatedAt time.Time      `json:"created_at"`
	UpdatedAt time.Time      `json:"updated_at"`
	DeletedAt gorm.DeletedAt `gorm:"index" json:"deleted_at,omitempty"`

	Project Project `gorm:"foreignKey:ProjectID;references:ID"`
}

func (Column) TableName() string {
	return "columns"
}
