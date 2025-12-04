# Blanco Project Structure

## 📁 Struktur Folder

```
blanco/
├── backend/              # ✨ Backend Go code
│   ├── app.go           # Application logic & Wails bindings
│   ├── config/
│   │   └── database.go  # Database connection & migration
│   ├── models/          # Database models (schemas)
│   │   └── user.go
│   ├── services/        # Business logic layer
│   │   └── user_service.go
│   ├── handlers/        # Wails binding layer
│   │   └── user_handler.go
│   └── utils/           # Helper functions
├── frontend/            # React/Vite frontend
│   ├── src/
│   │   ├── App.tsx      # Main React component
│   │   └── App.css
│   └── wailsjs/         # Auto-generated Wails bindings
│       └── go/
│           └── backend/ # Backend bindings
├── main.go              # Entry point (root)
├── go.mod               # Go dependencies
├── go.sum
├── wails.json           # Wails configuration
├── STRUCTURE.md         # This file
└── DATABASE.md          # Database documentation
```

## 🚀 Cara Kerja

### Backend (Go)
- **Package**: `backend`
- **Location**: `backend/app.go`
- **Methods**: 
  - `Greet(name string) string` - Returns greeting
  - `MyName() string` - Returns "Blanco"

### Frontend (React + TypeScript)
- **Import bindings**: `import { MyName } from '../wailsjs/go/backend/App'`
- **Usage**: Call backend methods as async functions
  ```tsx
  useEffect(() => {
    MyName().then(setName)
  }, [])
  ```

## 📝 Development Workflow

### 1. Running the App
```bash
wails dev
```

### 2. Adding New Backend Methods
1. Tambahkan method di `backend/app.go`
2. Wails akan auto-generate bindings
3. Import dari `../wailsjs/go/backend/App` di frontend

### 3. Adding New Folders in Backend
Contoh struktur yang bisa dikembangkan:
```
backend/
├── app.go          # Main app
├── models/         # Data models
├── services/       # Business logic
└── handlers/       # API handlers
```

## ⚙️ Commands

```bash
# Development mode
wails dev

# Build production
wails build

# Generate bindings only
wails generate module

# Install frontend deps
cd frontend && pnpm install
```

## 🎯 Best Practices

1. **Backend code** → dalam folder `backend/`
2. **Export methods** dengan huruf kapital agar bisa diakses dari frontend
3. **Async calls** di frontend menggunakan `.then()` atau `async/await`
4. Bindings **auto-generated**, jangan edit manual

## 🔄 Sinkronisasi Backend-Frontend

Setiap kali Anda:
- Menambah method baru di backend
- Mengubah signature method
- Menjalankan `wails dev`

Wails akan otomatis regenerate bindings di `frontend/wailsjs/go/backend/`
