-- Jalankan script ini di MySQL untuk setup database

CREATE DATABASE IF NOT EXISTS weather_app;

USE weather_app;

CREATE TABLE IF NOT EXISTS weather_history (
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

-- Cek apakah tabel berhasil dibuat
SHOW TABLES;
