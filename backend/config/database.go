package config

import (
	"fmt"
	"log"
	"os"
	"path/filepath"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

var DB *gorm.DB

// InitDatabase initializes the SQLite database connection
func InitDatabase() error {
	log.Println("🔧 Initializing database...")

	// Get user's home directory
	homeDir, err := os.UserHomeDir()
	if err != nil {
		log.Printf("❌ Failed to get home directory: %v", err)
		return fmt.Errorf("failed to get home directory: %w", err)
	}
	log.Printf("✅ Home directory: %s", homeDir)

	// Create data directory if it doesn't exist
	dataDir := filepath.Join(homeDir, ".blanco")
	log.Printf("📁 Creating data directory: %s", dataDir)
	if err := os.MkdirAll(dataDir, 0755); err != nil {
		log.Printf("❌ Failed to create data directory: %v", err)
		return fmt.Errorf("failed to create data directory: %w", err)
	}
	log.Printf("✅ Data directory ready")

	// Database file path
	dbPath := filepath.Join(dataDir, "blanco.db")
	log.Printf("💾 Database path: %s", dbPath)

	// Open database connection
	db, err := gorm.Open(sqlite.Open(dbPath), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Info),
	})
	if err != nil {
		log.Printf("❌ Failed to open database: %v", err)
		return fmt.Errorf("failed to connect to database: %w", err)
	}

	DB = db
	log.Printf("✅ Database initialized successfully at: %s", dbPath)
	return nil
}

// AutoMigrate runs database migrations
func AutoMigrate(models ...any) error {
	if DB == nil {
		log.Println("❌ Database not initialized for migration")
		return fmt.Errorf("database not initialized")
	}
	log.Println("🔄 Running database migrations...")
	if err := DB.AutoMigrate(models...); err != nil {
		log.Printf("❌ Migration failed: %v", err)
		return err
	}
	log.Printf("✅ Successfully migrated %d models", len(models))
	return nil
}

// GetDB returns the database instance
func GetDB() *gorm.DB {
	return DB
}
