package models

import (
	"time"

	"gorm.io/gorm"
)

type Task struct {
	ID          uint           `gorm:"primaryKey" json:"id"`
	ProjectID   uint           `gorm:"not null" json:"project_id"`
	ColumnID    uint           `gorm:"not null" json:"column_id"`
	Title       string         `gorm:"size:100;not null" json:"title"`
	Description string         `gorm:"size:255;not null" json:"description"`
	Priority    string         `gorm:"size:10;not null" json:"priority"`
	Position    int            `gorm:"not null" json:"position"`
	CreatedAt   time.Time      `json:"created_at"`
	UpdatedAt   time.Time      `json:"updated_at"`
	DeletedAt   gorm.DeletedAt `gorm:"index" json:"deleted_at,omitempty"`

	Column  Column  `gorm:"foreignKey:ColumnID;references:ID"`
	Project Project `gorm:"foreignKey:ProjectID;references:ID"`
}

func (Task) TableName() string {
	return "tasks"
}
