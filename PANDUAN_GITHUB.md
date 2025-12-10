# 📚 PANDUAN UPLOAD KE GITHUB

## 🎯 Langkah-Langkah Upload ke GitHub

### **STEP 1: Persiapan Git**

1. **Buka Terminal/Command Prompt** di folder aplikasi
   ```bash
   cd "C:\Users\user\Downloads\apk prediksi cuaca"
   ```

2. **Inisialisasi Git Repository**
   ```bash
   git init
   ```

3. **Konfigurasi Git (Jika belum pernah)**
   ```bash
   git config --global user.name "Nama Anda"
   git config --global user.email "email@anda.com"
   ```

### **STEP 2: Buat Repository di GitHub**

1. **Buka GitHub.com** di browser
2. **Login** ke akun GitHub Anda
3. **Klik tombol "New"** atau "+" di pojok kanan atas
4. **Pilih "New repository"**
5. **Isi form:**
   - Repository name: `aplikasi-prediksi-cuaca`
   - Description: `Aplikasi Prediksi Cuaca Indonesia dengan GIS dan Forecast Multi-Hari`
   - Public/Private: Pilih sesuai keinginan
   - ✅ Add a README file: **JANGAN CENTANG** (kita sudah punya)
   - ✅ Add .gitignore: **JANGAN CENTANG** (kita sudah punya)
   - ✅ Choose a license: **JANGAN CENTANG** (opsional)
6. **Klik "Create repository"**

### **STEP 3: Tambahkan File ke Git**

1. **Tambahkan semua file**
   ```bash
   git add .
   ```

2. **Commit pertama**
   ```bash
   git commit -m "Initial commit: Aplikasi Prediksi Cuaca dengan GIS dan Forecast Multi-Hari"
   ```

### **STEP 4: Connect ke GitHub Repository**

1. **Tambahkan remote origin** (ganti URL dengan repository Anda)
   ```bash
   git remote add origin https://github.com/USERNAME/aplikasi-prediksi-cuaca.git
   ```

2. **Set branch utama**
   ```bash
   git branch -M main
   ```

3. **Push ke GitHub**
   ```bash
   git push -u origin main
   ```

### **STEP 5: Verifikasi Upload**

1. **Refresh halaman GitHub repository**
2. **Pastikan semua file sudah terupload**
3. **Cek README.md tampil dengan baik**

---

## 🔧 Perintah Git yang Berguna

### **Update Repository (Setelah ada perubahan):**
```bash
# Tambahkan file yang berubah
git add .

# Commit dengan pesan
git commit -m "Update: Deskripsi perubahan"

# Push ke GitHub
git push
```

### **Cek Status:**
```bash
# Lihat status file
git status

# Lihat history commit
git log --oneline

# Lihat remote repository
git remote -v
```

### **Clone Repository (Download dari GitHub):**
```bash
git clone https://github.com/USERNAME/aplikasi-prediksi-cuaca.git
```

---

## 📝 Tips Penting

### **1. File yang TIDAK akan diupload (.gitignore):**
- `node_modules/` - Dependencies (akan diinstall dengan npm install)
- `*.db` - Database file (akan dibuat otomatis)
- `.env` - Environment variables (rahasia)
- `logs/` - File log

### **2. File yang AKAN diupload:**
- Semua file source code (HTML, CSS, JS)
- `package.json` - Daftar dependencies
- `README.md` - Dokumentasi
- `.env.example` - Contoh environment variables
- `.gitignore` - Daftar file yang diabaikan

### **3. Setelah Clone dari GitHub:**
```bash
# Install dependencies
npm install

# Copy environment file
copy backend\.env.example backend\.env

# Jalankan aplikasi
npm start
```

---

## 🌟 Keuntungan Upload ke GitHub

1. **Backup Aman** - Code tersimpan di cloud
2. **Version Control** - Track semua perubahan
3. **Kolaborasi** - Bisa dikerjakan tim
4. **Portfolio** - Showcase project Anda
5. **Open Source** - Berbagi dengan komunitas
6. **CI/CD** - Otomasi deployment
7. **Issue Tracking** - Manage bug dan feature request

---

## 📋 Checklist Sebelum Upload

- ✅ Git sudah terinstall
- ✅ Akun GitHub sudah ada
- ✅ File .gitignore sudah dibuat
- ✅ File .env.example sudah dibuat
- ✅ README.md sudah lengkap
- ✅ Aplikasi sudah ditest dan berjalan
- ✅ Tidak ada file sensitif (password, API key)

---

## 🚨 Hal yang Harus Dihindari

1. **JANGAN upload file .env** (berisi data sensitif)
2. **JANGAN upload node_modules** (file besar, tidak perlu)
3. **JANGAN upload database file** (data lokal)
4. **JANGAN upload log files** (tidak penting)
5. **JANGAN commit password** atau API key

---

## 🎯 Struktur Repository yang Baik

```
aplikasi-prediksi-cuaca/
├── README.md                 ← Dokumentasi utama
├── package.json             ← Dependencies
├── .gitignore              ← File yang diabaikan
├── PANDUAN_GITHUB.md       ← Panduan ini
├── backend/
│   ├── server.js           ← Server utama
│   ├── database.js         ← Database config
│   └── .env.example        ← Contoh environment
├── frontend/
│   ├── index.html          ← Homepage
│   ├── map.html            ← Peta GIS
│   ├── result.html         ← Hasil prediksi
│   ├── history.html        ← Riwayat
│   ├── css/
│   │   └── style.css       ← Styling
│   └── js/
│       ├── app.js          ← Main JavaScript
│       ├── map.js          ← Peta JavaScript
│       └── chart-config.js ← Chart JavaScript
└── docs/                   ← Dokumentasi tambahan
    ├── FITUR_GIS.md
    ├── FITUR_FORECAST_MULTI_HARI.md
    └── CARA_MENJALANKAN.md
```

---

## 🎉 Setelah Upload Berhasil

1. **Share Repository** - Bagikan link ke teman/kolega
2. **Update README** - Tambahkan screenshot dan demo
3. **Add Topics** - Tag repository dengan topik relevan
4. **Create Releases** - Buat versi release
5. **Enable GitHub Pages** - Host aplikasi gratis (opsional)
6. **Add License** - Pilih lisensi open source

---

## 📞 Troubleshooting

### **Error: "remote origin already exists"**
```bash
git remote remove origin
git remote add origin https://github.com/USERNAME/repo-name.git
```

### **Error: "Permission denied"**
- Pastikan username/password GitHub benar
- Atau gunakan Personal Access Token

### **Error: "Repository not found"**
- Pastikan URL repository benar
- Pastikan repository sudah dibuat di GitHub

### **File tidak terupload**
- Cek .gitignore, mungkin file diabaikan
- Gunakan `git status` untuk cek status file

---

## 🎊 Selamat!

Setelah mengikuti panduan ini, aplikasi prediksi cuaca Anda akan tersimpan aman di GitHub dan bisa diakses dari mana saja! 🌤️📱