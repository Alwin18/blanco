# 🏗️ Build & Distribution Guide

Panduan lengkap untuk build dan distribusi aplikasi Blanco.

## 📋 Prerequisites

Pastikan Anda sudah menginstall:

1. **Go** (v1.21 atau lebih baru)
   ```bash
   go version
   ```

2. **Node.js & pnpm**
   ```bash
   node --version
   pnpm --version
   ```

3. **Wails CLI**
   ```bash
   go install github.com/wailsapp/wails/v2/cmd/wails@latest
   ```

4. **Dependencies untuk Linux**
   ```bash
   # Ubuntu/Debian
   sudo apt-get install build-essential libgtk-3-dev libwebkit2gtk-4.0-dev

   # Fedora
   sudo dnf install gcc-c++ gtk3-devel webkit2gtk3-devel

   # Arch
   sudo pacman -S gcc pkg-config gtk3 webkit2gtk
   ```

---

## 🚀 Quick Build (Menggunakan Script)

### 1. Berikan permission pada script
```bash
chmod +x build.sh
```

### 2. Jalankan build script
```bash
./build.sh
```

Script akan otomatis:
- ✅ Check instalasi Wails
- ✅ Install frontend dependencies
- ✅ Build aplikasi
- ✅ Menampilkan lokasi executable

---

## 🔧 Manual Build

### Build untuk Development
```bash
wails dev
```

### Build untuk Production
```bash
wails build
```

### Build dengan Mode Production (Optimized)
```bash
wails build -clean -upx
```

**Flags:**
- `-clean`: Membersihkan build sebelumnya
- `-upx`: Compress executable menggunakan UPX (mengurangi ukuran file ~50%)

---

## 📦 Distribusi ke Linux Lain

Setelah build berhasil, executable akan ada di: `build/bin/blanco`

### Cara 1: Distribusi Executable Saja
```bash
# Copy executable
cp build/bin/blanco /path/to/destination/
```

⚠️ **Catatan:** User target harus punya GTK3 dan WebKit2GTK terinstall.

### Cara 2: Membuat AppImage (Portable)
```bash
# Install appimagetool
wget https://github.com/AppImage/AppImageKit/releases/download/continuous/appimagetool-x86_64.AppImage
chmod +x appimagetool-x86_64.AppImage

# Buat struktur AppDir
mkdir -p Blanco.AppDir/usr/bin
cp build/bin/blanco Blanco.AppDir/usr/bin/

# Buat desktop file
cat > Blanco.AppDir/blanco.desktop << EOF
[Desktop Entry]
Name=Blanco
Exec=blanco
Icon=blanco
Type=Application
Categories=Utility;
EOF

# Buat AppImage
./appimagetool-x86_64.AppImage Blanco.AppDir
```

### Cara 3: Compress dengan tar.gz
```bash
cd build/bin
tar -czf blanco-linux-amd64.tar.gz blanco
```

Distribusikan file `blanco-linux-amd64.tar.gz`

---

## 🐧 Menjalankan di Linux Lain

### Setelah download executable:

1. Berikan permission execute
   ```bash
   chmod +x blanco
   ```

2. Jalankan aplikasi
   ```bash
   ./blanco
   ```

### Jika ada error dependency:

#### Ubuntu/Debian
```bash
sudo apt-get install libgtk-3-0 libwebkit2gtk-4.0-37
```

#### Fedora
```bash
sudo dnf install gtk3 webkit2gtk3
```

#### Arch
```bash
sudo pacman -S gtk3 webkit2gtk
```

---

## 📊 Build Sizes

| Build Type | Approximate Size |
|------------|------------------|
| Normal | ~40-60 MB |
| With UPX | ~20-30 MB |
| AppImage | ~50-70 MB |

---

## 🔍 Troubleshooting

### Build gagal: "wails: command not found"
```bash
# Pastikan GOPATH/bin ada di PATH
export PATH=$PATH:$(go env GOPATH)/bin

# Install ulang wails
go install github.com/wailsapp/wails/v2/cmd/wails@latest
```

### Build gagal: missing dependencies
```bash
# Check doctor
wails doctor

# Install missing dependencies sesuai OS
```

### Executable tidak jalan di Linux target
- Pastikan target Linux punya GTK3 dan WebKit2GTK
- Gunakan AppImage untuk portabilitas maksimal

---

## 📝 CI/CD Ready

Script `build.sh` sudah CI/CD ready dan bisa digunakan di:
- GitHub Actions
- GitLab CI
- Docker builds
- Manual builds

---

## 💡 Tips

1. **Reduce size**: Gunakan flag `-upx` saat build
2. **Cross compilation**: Tidak disupport Wails, harus build di OS target
3. **Auto-update**: Pertimbangkan menggunakan sistem update untuk distribusi
4. **Signing**: Untuk distribusi production, sign executable Anda

---

## 📞 Support

Jika ada masalah:
- Check [Wails Documentation](https://wails.io)
- Check `wails doctor` untuk diagnosis
- Review build logs di `build/` directory
