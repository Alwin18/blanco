# 🔧 Troubleshooting Guide - Blanco

Panduan untuk mengatasi masalah umum saat menjalankan Blanco di komputer lain.

---

## ❓ Database `blanco.db` Tidak Terbuat

### Gejala
- Aplikasi berjalan tapi database tidak ada di `~/.blanco/blanco.db`
- Error saat login atau mengakses data

### Cara Diagnosis

#### 1. **Jalankan aplikasi dari terminal**
```bash
./blanco
```

Perhatikan log yang muncul. Seharusnya ada:
```
🚀 Starting Blanco application...
📊 Step 1: Database initialization
🔧 Initializing database...
✅ Home directory: /home/username
📁 Creating data directory: /home/username/.blanco
✅ Data directory ready
💾 Database path: /home/username/.blanco/blanco.db
✅ Database initialized successfully at: /home/username/.blanco/blanco.db
📊 Step 2: Database migration
🔄 Running database migrations...
✅ Successfully migrated 4 models
✅ Blanco application started successfully!
```

#### 2. **Cek apakah direktori `.blanco` ada**
```bash
ls -la ~ | grep blanco
```

Seharusnya ada:
```
drwxr-xr-x  2 username username 4096 Dec  4 17:00 .blanco
```

#### 3. **Cek isi direktori `.blanco`**
```bash
ls -la ~/.blanco/
```

Seharusnya ada file `blanco.db`:
```
-rw-r--r-- 1 username username 12288 Dec  4 17:00 blanco.db
```

---

## 🔴 Kemungkinan Masalah & Solusi

### Masalah 1: Permission Denied

**Log Error:**
```
❌ Failed to create data directory: permission denied
```

**Solusi:**
```bash
# Pastikan home directory bisa diakses
chmod 755 ~

# Atau buat manual direktori .blanco
mkdir -p ~/.blanco
chmod 755 ~/.blanco
```

---

### Masalah 2: Disk Full

**Log Error:**
```
❌ Failed to open database: disk I/O error
```

**Solusi:**
```bash
# Cek space disk
df -h ~

# Hapus file tidak terpakai jika perlu
```

---

### Masalah 3: SQLite Tidak Terinstall

**Log Error:**
```
❌ Failed to open database: ... libsqlite3.so ...
```

**Solusi:**
```bash
# Ubuntu/Debian
sudo apt-get install sqlite3 libsqlite3-dev

# Fedora
sudo dnf install sqlite sqlite-devel

# Arch
sudo pacman -S sqlite
```

---

### Masalah 4: Home Directory Tidak Ditemukan

**Log Error:**
```
❌ Failed to get home directory
```

**Solusi:**
```bash
# Pastikan environment variable HOME ada
echo $HOME

# Jika tidak ada, set manual
export HOME=/home/username
```

---

## 🧪 Testing Database Manually

Jika aplikasi sudah jalan tapi masih ada masalah database:

### 1. Cek apakah database bisa dibuka
```bash
sqlite3 ~/.blanco/blanco.db ".tables"
```

Seharusnya menampilkan:
```
columns  projects  tasks  users
```

### 2. Cek struktur tabel users
```bash
sqlite3 ~/.blanco/blanco.db ".schema users"
```

### 3. Cek isi database
```bash
sqlite3 ~/.blanco/blanco.db "SELECT * FROM users;"
```

---

## 📋 Checklist Deployment ke Komputer Lain

Sebelum distribute, pastikan:

- [ ] Build dengan `./build.sh` atau `wails build`
- [ ] Test executable di komputer Anda terlebih dahulu
- [ ] Pastikan komputer target punya GTK3 dan WebKit2GTK
- [ ] Pastikan executable punya permission execute (`chmod +x blanco`)
- [ ] Jalankan dari terminal pertama kali untuk lihat log

---

## 🆘 Debug Mode

Untuk mendapatkan log yang lebih detail:

### Cara 1: Jalankan dari Terminal
```bash
./blanco 2>&1 | tee blanco.log
```

Log akan tersimpan di `blanco.log`

### Cara 2: Set Environment Variable
```bash
export BLANCO_DEBUG=1
./blanco
```

---

## 📞 Getting Help

Jika masalah masih berlanjut, share informasi berikut:

1. **OS & Versi**
   ```bash
   cat /etc/os-release
   ```

2. **Log lengkap** dari terminal saat menjalankan aplikasi

3. **Output dari:**
   ```bash
   ls -la ~/.blanco/
   echo $HOME
   df -h ~
   ```

4. **Dependencies check:**
   ```bash
   which sqlite3
   ldconfig -p | grep gtk
   ldconfig -p | grep webkit
   ```

---

## 🎯 Quick Fix untuk Development

Jika hanya untuk testing dan tidak peduli lokasi database:

1. Buat database manual:
   ```bash
   mkdir -p ~/.blanco
   touch ~/.blanco/blanco.db
   chmod 644 ~/.blanco/blanco.db
   ```

2. Jalankan aplikasi lagi

Database akan di-initialize oleh aplikasi.
