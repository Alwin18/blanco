# SQLite Database Setup - Blanco

## ✅ Setup Complete!

Database SQLite sudah berhasil disetup dengan GORM sebagai ORM.

---

## 📂 Struktur Database Backend

```
backend/
├── config/
│   └── database.go       # Database connection & migration
├── models/
│   └── user.go          # User model (example)
├── services/
│   └── user_service.go  # Business logic layer
└── handlers/
    └── user_handler.go  # Wails binding layer
```

---

## 🗄️ Database Info

- **Engine**: SQLite
- **ORM**: GORM v1.31.1
- **Location**: `~/.blanco/blanco.db`
- **Auto-Migration**: ✅ Enabled

---

## 📊 Models

### User Model
```go
type User struct {
    ID        uint           `gorm:"primaryKey"`
    Name      string         `gorm:"size:100;not null"`
    Email     string         `gorm:"size:100;unique;not null"`
    CreatedAt time.Time
    UpdatedAt time.Time
    DeletedAt gorm.DeletedAt `gorm:"index"` // Soft delete
}
```

**Features**:
- ✅ Primary key auto-increment
- ✅ Email unique constraint
- ✅ Soft delete support
- ✅ Timestamps (created_at, updated_at)

---

## 🔌 API Methods (Wails Bindings)

### Available in Frontend:

```typescript
// Create user
CreateUser(name: string, email: string): Promise<string>

// Get single user
GetUser(id: number): Promise<models.User>

// Get all users
GetAllUsers(): Promise<models.User[]>

// Update user
UpdateUser(id: number, name: string, email: string): Promise<string>

// Delete user (soft delete)
DeleteUser(id: number): Promise<string>
```

---

## 🎯 Cara Menggunakan di Frontend

### Import bindings:
```tsx
import { CreateUser, GetAllUsers } from '../wailsjs/go/backend/App'
import { models } from '../wailsjs/go/models'
```

### Example Usage:
```tsx
// Create user
const result = await CreateUser("John Doe", "john@example.com")

// Get all users
const users = await GetAllUsers()
console.log(users) // Array of User objects

// Get single user
const user = await GetUser(1)
```

---

## 🏗️ Architecture Layers

### 1. **Config Layer** (`config/database.go`)
- Handles database connection
- Manages migrations
- Provides DB instance

### 2. **Model Layer** (`models/`)
- Defines database schemas
- GORM tags for table structure

### 3. **Service Layer** (`services/`)
- Business logic
- CRUD operations
- Error handling

### 4. **Handler Layer** (`handlers/`)
- Exposes methods to Wails
- Calls service methods
- Format responses for frontend

### 5. **App Layer** (`app.go`)
- Binds handlers to Wails
- Public API untuk frontend

---

## ➕ Cara Menambah Model Baru

### 1. Buat Model
```go
// backend/models/product.go
package models

type Product struct {
    ID          uint    `gorm:"primaryKey"`
    Name        string  `gorm:"size:200;not null"`
    Price       float64 `gorm:"not null"`
    Description string  `gorm:"type:text"`
}
```

### 2. Buat Service
```go
// backend/services/product_service.go
package services

import (
    "blanco/backend/config"
    "blanco/backend/models"
)

type ProductService struct{}

func NewProductService() *ProductService {
    return &ProductService{}
}

func (s *ProductService) GetAllProducts() ([]models.Product, error) {
    var products []models.Product
    err := config.GetDB().Find(&products).Error
    return products, err
}
```

### 3. Buat Handler
```go
// backend/handlers/product_handler.go
package handlers

import (
    "blanco/backend/models"
    "blanco/backend/services"
)

type ProductHandler struct {
    productService *services.ProductService
}

func NewProductHandler() *ProductHandler {
    return &ProductHandler{
        productService: services.NewProductService(),
    }
}

func (h *ProductHandler) GetProducts() ([]models.Product, error) {
    return h.productService.GetAllProducts()
}
```

### 4. Tambahkan ke App
```go
// backend/app.go
type App struct {
    ctx            context.Context
    userHandler    *handlers.UserHandler
    productHandler *handlers.ProductHandler  // ← Add this
}

func NewApp() *App {
    return &App{
        userHandler:    handlers.NewUserHandler(),
        productHandler: handlers.NewProductHandler(),  // ← Add this
    }
}

// Add migration in Startup
func (a *App) Startup(ctx context.Context) {
    // ...
    config.AutoMigrate(&models.User{}, &models.Product{})  // ← Add model
}

// Expose method
func (a *App) GetProducts() ([]models.Product, error) {
    return a.productHandler.GetProducts()
}
```

### 5. Regenerate Bindings
```bash
wails generate module
```

### 6. Use in Frontend
```tsx
import { GetProducts } from '../wailsjs/go/backend/App'

const products = await GetProducts()
```

---

## 🔍 Database Logs

GORM sudah dikonfigurasi dengan logging mode `Info`. Anda akan melihat SQL queries di console saat development:

```
2025/12/04 11:17:00 Database initialized at: /home/gobe/.blanco/blanco.db
2025/12/04 11:17:01 [0.129ms] [rows:0] SELECT * FROM `users` WHERE `users`.`deleted_at` IS NULL
```

---

## 🛠️ Database Tools

### View Database
```bash
sqlite3 ~/.blanco/blanco.db
```

### Common SQLite Commands:
```sql
.tables          -- List all tables
.schema users    -- Show table schema
SELECT * FROM users;  -- Query data
```

---

## 📖 GORM Documentation

- Query: https://gorm.io/docs/query.html
- Create: https://gorm.io/docs/create.html
- Update: https://gorm.io/docs/update.html
- Delete: https://gorm.io/docs/delete.html
- Associations: https://gorm.io/docs/associations.html

---

## ✨ Features Implemented

- ✅ SQLite database setup
- ✅ GORM ORM integration
- ✅ Auto-migration on startup
- ✅ User model with CRUD operations
- ✅ Layered architecture (Model → Service → Handler → App)
- ✅ Wails bindings auto-generated
- ✅ Soft delete support
- ✅ Demo UI with user management

---

**Happy Coding! 🚀**
