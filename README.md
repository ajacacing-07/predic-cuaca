# 🌤️ Aplikasi Prediksi Cuaca Indonesia

Aplikasi web modern untuk prediksi cuaca dengan peta interaktif GIS dan forecast multi-hari. Menggunakan data real-time dari Open-Meteo API.

![Weather App](https://img.shields.io/badge/Weather-App-blue?style=for-the-badge&logo=weather)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)

## 📸 Screenshot

*Tambahkan screenshot aplikasi di sini*

## 🚀 Demo Live

*Link demo akan ditambahkan setelah deployment*

## ✨ Fitur

- 🌍 Data cuaca real-time berdasarkan kota
- 📊 Prediksi cuaca besok menggunakan algoritma JavaScript
- 📈 Grafik tren suhu 7 hari
- 💾 Penyimpanan riwayat prediksi ke database
- 🎨 Desain modern dan responsif dengan Bootstrap
- 🔒 API key tersimpan aman di backend

## ✨ Fitur Utama

- 🌍 **Peta Interaktif GIS** - Klik lokasi manapun untuk cek cuaca
- 📅 **Forecast Multi-Hari** - Prediksi 7 hari + data historis 7 hari
- 🎯 **Geolocation** - Deteksi lokasi otomatis
- 📊 **Grafik Interaktif** - Visualisasi tren cuaca dengan Chart.js
- 🏙️ **Quick City Access** - Tombol cepat untuk kota-kota besar Indonesia
- 💾 **Riwayat Prediksi** - Simpan dan lihat prediksi sebelumnya
- 📱 **Responsive Design** - Optimal di desktop, tablet, dan mobile
- 🆓 **Gratis Selamanya** - Tanpa API key atau registrasi

## 🛠️ Teknologi

- **Frontend**: HTML5, CSS3 (Bootstrap 5), JavaScript ES6, Chart.js, Leaflet.js
- **Backend**: Node.js, Express.js
- **Database**: SQLite
- **Maps**: Leaflet.js + OpenStreetMap
- **Weather API**: Open-Meteo API (Gratis, Tanpa API Key!)
- **Geocoding**: Open-Meteo Geocoding API

## 📋 Prasyarat

- Node.js (v14 atau lebih baru)
- Tidak perlu API key! (menggunakan Open-Meteo API yang gratis)

## 🚀 Quick Start

### **Clone Repository**
```bash
git clone https://github.com/USERNAME/aplikasi-prediksi-cuaca.git
cd aplikasi-prediksi-cuaca
```

### **Install Dependencies**
```bash
npm install
```

### **Setup Environment**
```bash
# Copy environment file (opsional - aplikasi bisa jalan tanpa konfigurasi)
copy backend\.env.example backend\.env
```

### **Jalankan Aplikasi**
```bash
npm start
```

### **Buka Browser**
```
http://localhost:3000
```

**That's it! 🎉** Aplikasi siap digunakan tanpa konfigurasi tambahan.

## 📱 Cara Menggunakan

1. **Home Page** - Klik "Mulai Prediksi"
2. **Input Lokasi** - Masukkan nama kota (contoh: Jakarta, Bandung, Surabaya)
3. **Hasil Prediksi** - Lihat cuaca hari ini, prediksi besok, dan grafik tren
4. **Simpan** - Klik "Simpan ke Riwayat" untuk menyimpan prediksi
5. **Riwayat** - Lihat semua prediksi yang telah disimpan

## 🧮 Algoritma Prediksi

### Prediksi Suhu Besok
```javascript
predictedTemp = (currentTemp * 0.7) + (avgHistoricalTemp * 0.3)
```

### Prediksi Hujan/Cerah
```javascript
if (humidity > 80 || cloudiness > 60) {
  prediction = "Kemungkinan Hujan"
} else {
  prediction = "Cerah / Berawan"
}
```

## 📊 Database Schema

```sql
CREATE TABLE weather_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  date DATETIME DEFAULT CURRENT_TIMESTAMP,
  city VARCHAR(255) NOT NULL,
  temp_today FLOAT NOT NULL,
  predicted_temp FLOAT NOT NULL,
  predicted_rain VARCHAR(100) NOT NULL,
  humidity INT NOT NULL,
  pressure INT NOT NULL,
  wind_speed FLOAT NOT NULL,
  cloud INT DEFAULT 0
);
```

## 🔌 API Endpoints

- `GET /api/weather/:city` - Ambil data cuaca dari Open-Meteo API
- `GET /api/history` - Ambil semua riwayat prediksi
- `GET /api/history-chart/:city` - Ambil data untuk grafik
- `POST /api/save-prediction` - Simpan prediksi baru
- `DELETE /api/history/:id` - Hapus riwayat

## 🎨 Warna Tema

- Primary: `#3A82F7` (Biru)
- Success: `#10b981` (Hijau)
- Warning: `#f59e0b` (Kuning)
- Danger: `#ef4444` (Merah)

## 📱 Cara Menggunakan

### **1. Pencarian Cuaca**
- Ketik nama kota di search box
- Atau klik tombol kota populer (Jakarta, Bandung, dll)
- Lihat cuaca hari ini + prediksi 7 hari

### **2. Peta Interaktif GIS**
- Klik menu "Peta GIS"
- Klik lokasi manapun di peta Indonesia
- Gunakan tombol "Lokasi Saya" untuk GPS
- Tampilkan cuaca kota-kota besar sekaligus

### **3. Analisis Multi-Hari**
- Lihat prediksi 7 hari ke depan
- Bandingkan dengan data 7 hari terakhir
- Analisis tren suhu dan curah hujan
- Export data untuk perencanaan

## 📊 Data yang Ditampilkan

- 🌡️ **Suhu** - Real-time, maksimum, minimum
- 💧 **Kelembapan** - Persentase kelembapan udara
- 💨 **Angin** - Kecepatan dan arah angin
- ☁️ **Awan** - Tingkat keberawan
- 🌧️ **Hujan** - Curah hujan dan probabilitas
- 📈 **Grafik** - Tren suhu 7 hari
- 📍 **Lokasi** - Koordinat GPS presisi

## 🗺️ Fitur GIS

- **Peta Interaktif** - Leaflet.js + OpenStreetMap
- **Click-to-Weather** - Klik lokasi untuk cek cuaca
- **Geolocation** - Deteksi lokasi otomatis
- **Multiple Markers** - Bandingkan cuaca beberapa lokasi
- **Color-coded Markers** - Warna berdasarkan suhu
- **Weather Popup** - Info detail di popup
- **Legend** - Legenda warna suhu

## 📅 Forecast Multi-Hari

- **7 Hari Ke Depan** - Prediksi cuaca lengkap
- **7 Hari Terakhir** - Data historis
- **Weather Cards** - Visual cards dengan emoji
- **Detail Table** - Tabel lengkap semua data
- **Trend Analysis** - Analisis pola cuaca

## 📝 Catatan

- ✅ **Tanpa API Key** - Langsung bisa digunakan
- ✅ **Gratis Selamanya** - Open-Meteo API gratis tanpa limit
- ✅ **Auto Database** - SQLite dibuat otomatis
- ✅ **Global Coverage** - Mendukung kota di seluruh dunia
- ✅ **Real-time Data** - Update setiap jam
- ✅ **Mobile Friendly** - Responsive di semua device

## 📁 Struktur Project

```
aplikasi-prediksi-cuaca/
├── README.md                    # Dokumentasi utama
├── package.json                 # Dependencies
├── .gitignore                  # File yang diabaikan Git
├── backend/
│   ├── server.js               # Server Express.js
│   ├── database.js             # Konfigurasi SQLite
│   ├── .env.example            # Contoh environment variables
│   └── .env                    # Environment variables (local)
├── frontend/
│   ├── index.html              # Homepage dengan search
│   ├── map.html                # Peta GIS interaktif
│   ├── result.html             # Hasil prediksi + forecast
│   ├── history.html            # Riwayat prediksi
│   ├── css/
│   │   └── style.css           # Styling utama
│   └── js/
│       ├── app.js              # JavaScript utama
│       ├── map.js              # JavaScript peta GIS
│       └── chart-config.js     # Konfigurasi Chart.js
├── docs/                       # Dokumentasi lengkap
│   ├── FITUR_GIS.md           # Dokumentasi fitur GIS
│   ├── FITUR_FORECAST_MULTI_HARI.md  # Dokumentasi forecast
│   ├── PERUBAHAN_TERBARU.md   # Changelog
│   └── CARA_MENJALANKAN.md    # Panduan instalasi
└── weather_app.db             # Database SQLite (auto-generated)
```

## 🤝 Contributing

1. Fork repository ini
2. Buat branch fitur baru (`git checkout -b fitur-baru`)
3. Commit perubahan (`git commit -am 'Tambah fitur baru'`)
4. Push ke branch (`git push origin fitur-baru`)
5. Buat Pull Request

## 🐛 Troubleshooting

### **Aplikasi tidak bisa dijalankan**
```bash
# Pastikan Node.js terinstall
node --version
npm --version

# Install ulang dependencies
rm -rf node_modules
npm install
```

### **Error: City not found**
- Pastikan nama kota ditulis dengan benar
- Coba gunakan nama kota dalam bahasa Indonesia atau Inggris
- Contoh: Jakarta, Bandung, Surabaya, Jepara, Semarang

### **Error: Cannot connect to server**
- Pastikan server sudah dijalankan dengan `npm start`
- Cek apakah port 3000 sudah digunakan aplikasi lain
- Coba ganti port di file `.env`

### **Peta tidak muncul**
- Pastikan koneksi internet aktif
- Refresh halaman (F5)
- Clear browser cache

### **Geolocation tidak bekerja**
- Pastikan GPS aktif di perangkat
- Izinkan akses lokasi di browser
- Gunakan HTTPS atau localhost

## 🌟 Keunggulan

- ✅ **Tanpa API Key** - Langsung bisa digunakan tanpa registrasi
- ✅ **Gratis Selamanya** - Open-Meteo API gratis tanpa limit
- ✅ **Data Akurat** - Data cuaca real-time dari sumber terpercaya
- ✅ **Mudah Digunakan** - Interface sederhana dan intuitif
- ✅ **Mendukung Indonesia** - Semua kota di Indonesia tersedia

## 📄 Lisensi

MIT License - Bebas digunakan untuk keperluan pribadi dan komersial.

## 🙏 Acknowledgments

- [Open-Meteo](https://open-meteo.com/) - Free weather API
- [Leaflet.js](https://leafletjs.com/) - Interactive maps
- [Chart.js](https://www.chartjs.org/) - Beautiful charts
- [Bootstrap](https://getbootstrap.com/) - CSS framework
- [Font Awesome](https://fontawesome.com/) - Icons
- [OpenStreetMap](https://www.openstreetmap.org/) - Map tiles

## 📞 Support

Jika Anda mengalami masalah atau memiliki pertanyaan:

1. Cek [dokumentasi lengkap](docs/)
2. Buka [Issues](../../issues) di GitHub
3. Baca [FAQ](docs/CARA_MENJALANKAN.md)

## ⭐ Star History

Jika project ini membantu Anda, berikan ⭐ untuk mendukung pengembangan!

---

**Dibuat dengan ❤️ untuk Indonesia** 🇮🇩
