# 🚀 PANDUAN LENGKAP MENJALANKAN APLIKASI PREDIKSI CUACA

## ✅ KABAR BAIK!

Aplikasi ini menggunakan **Open-Meteo API** yang:
- ✅ **GRATIS** tanpa batas
- ✅ **TIDAK PERLU API KEY**
- ✅ **TIDAK PERLU REGISTRASI**
- ✅ **LANGSUNG BISA DIGUNAKAN**

---

## 📋 LANGKAH-LANGKAH LENGKAP (SUPER MUDAH!)

### **STEP 1: Jalankan Server**

1. **Buka Terminal/PowerShell** di folder aplikasi

2. **Jalankan perintah:**
   ```bash
   powershell -ExecutionPolicy Bypass -Command "npm start"
   ```

3. **Tunggu sampai muncul:**
   ```
   🚀 Server running on http://localhost:3000
   ✅ Database initialized successfully (SQLite)
   ```

4. **Jangan tutup terminal!** Biarkan tetap berjalan.

---

### **STEP 2: Buka Aplikasi di Browser**

1. **Buka browser** (Chrome, Firefox, Edge, dll)

2. **Ketik di address bar:**
   ```
   http://localhost:3000
   ```

3. **Tekan Enter**

4. **Anda akan melihat halaman Home** aplikasi prediksi cuaca

---

### **STEP 3: Gunakan Aplikasi**

1. **Klik tombol "Mulai Prediksi"**

2. **Masukkan nama kota Indonesia**, contoh:
   - Jakarta
   - Bandung
   - Surabaya
   - Semarang
   - Yogyakarta
   - Jepara
   - Bali
   - Medan
   - Makassar

3. **Klik "Cari Cuaca"**

4. **Lihat hasil:**
   - Cuaca hari ini (suhu, kelembapan, angin, tekanan)
   - Prediksi cuaca besok
   - Grafik tren suhu

5. **Klik "Simpan ke Riwayat"** untuk menyimpan prediksi

6. **Klik menu "Riwayat"** untuk melihat semua prediksi yang tersimpan

---

## 🔧 TROUBLESHOOTING

### ❌ Error: "Kota tidak ditemukan"

**Penyebab:**
- Nama kota salah atau typo
- Kota terlalu kecil/tidak ada di database

**Solusi:**
1. Pastikan ejaan nama kota benar
2. Coba nama kota yang lebih besar (Jakarta, Bandung, Surabaya)
3. Gunakan nama kota dalam bahasa Indonesia atau Inggris

---

### ❌ Error: "Cannot connect to server"

**Penyebab:**
- Server belum dijalankan
- Port 3000 sudah digunakan aplikasi lain

**Solusi:**
1. Pastikan server sudah dijalankan dengan `npm start`
2. Cek terminal, pastikan ada pesan "Server running on http://localhost:3000"
3. Jika port 3000 digunakan, ubah PORT di file `.env` menjadi 3001 atau 3002

---

### ❌ Error: "npm: File cannot be loaded"

**Penyebab:**
- Execution policy Windows PowerShell

**Solusi:**
Gunakan perintah ini:
```bash
powershell -ExecutionPolicy Bypass -Command "npm start"
```

---

## 📝 CATATAN PENTING

1. **Open-Meteo API:**
   - Gratis selamanya
   - Tidak ada limit penggunaan
   - Tidak perlu registrasi atau API key

2. **Nama Kota:**
   - Gunakan nama kota dalam bahasa Inggris
   - Contoh: Jakarta, Bandung, Surabaya (bukan "Djakarta" atau "Soerabaja")

3. **Server Harus Tetap Berjalan:**
   - Jangan tutup terminal saat menggunakan aplikasi
   - Jika terminal ditutup, jalankan lagi `npm start`

4. **Database:**
   - Menggunakan SQLite (file: `weather_app.db`)
   - Otomatis dibuat saat pertama kali server dijalankan
   - Semua riwayat prediksi tersimpan di sini

---

## 🎯 RINGKASAN SINGKAT

```bash
# 1. Jalankan server:
powershell -ExecutionPolicy Bypass -Command "npm start"

# 2. Buka browser:
http://localhost:3000

# 3. Masukkan nama kota Indonesia dan lihat hasilnya!
# Tidak perlu API key atau registrasi!
```

---

## 📞 BANTUAN

Jika masih ada masalah:
1. Pastikan server sudah berjalan (lihat terminal)
2. Restart server (tutup terminal, jalankan lagi)
3. Coba nama kota yang berbeda
4. Cek console browser (F12) untuk melihat error
5. Pastikan koneksi internet aktif

---

**Selamat menggunakan Aplikasi Prediksi Cuaca! 🌤️**
