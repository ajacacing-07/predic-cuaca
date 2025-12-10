const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { initDatabase, getDb } = require('./database');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('frontend'));

(async () => {
  await initDatabase();
})();

// Endpoint: Get weather data using Open-Meteo API with forecast
app.get('/api/weather/:city', async (req, res) => {
  try {
    const { city } = req.params;
    
    // Step 1: Get coordinates from city name using geocoding
    const geoResponse = await axios.get(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=id&format=json`
    );
    
    if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
      return res.status(404).json({ 
        error: 'Kota tidak ditemukan',
        message: 'Pastikan nama kota ditulis dengan benar' 
      });
    }
    
    const location = geoResponse.data.results[0];
    const { latitude, longitude, name, country } = location;
    
    // Step 2: Get current weather + 7 day forecast + historical data
    const weatherResponse = await axios.get(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relativehumidity_2m,pressure_msl,cloudcover,windspeed_10m,weathercode&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode,windspeed_10m_max&timezone=Asia/Jakarta&past_days=7&forecast_days=7`
    );
    
    const current = weatherResponse.data.current;
    const daily = weatherResponse.data.daily;
    
    // Convert to format similar to OpenWeather for compatibility
    const weatherData = {
      name: name,
      sys: { country: country || 'ID' },
      main: {
        temp: current.temperature_2m,
        humidity: current.relativehumidity_2m,
        pressure: current.pressure_msl
      },
      wind: {
        speed: current.windspeed_10m
      },
      clouds: {
        all: current.cloudcover
      },
      weather: [{
        description: getWeatherDescription(current.weathercode),
        icon: getWeatherIcon(current.weathercode)
      }],
      coord: {
        lat: latitude,
        lon: longitude
      },
      // Add forecast data
      forecast: {
        daily: daily.time.map((date, index) => ({
          date: date,
          temp_max: daily.temperature_2m_max[index],
          temp_min: daily.temperature_2m_min[index],
          precipitation: daily.precipitation_sum[index],
          weathercode: daily.weathercode[index],
          wind_speed: daily.windspeed_10m_max[index],
          description: getWeatherDescription(daily.weathercode[index]),
          icon: getWeatherIcon(daily.weathercode[index])
        }))
      }
    };
    
    res.json(weatherData);
  } catch (error) {
    console.error('Weather API Error:', error.message);
    res.status(500).json({ 
      error: 'Gagal mengambil data cuaca',
      message: error.message 
    });
  }
});

// Helper function to convert weather code to description
function getWeatherDescription(code) {
  const weatherCodes = {
    0: 'Cerah',
    1: 'Sebagian Cerah',
    2: 'Berawan Sebagian',
    3: 'Berawan',
    45: 'Berkabut',
    48: 'Kabut Tebal',
    51: 'Gerimis Ringan',
    53: 'Gerimis Sedang',
    55: 'Gerimis Lebat',
    61: 'Hujan Ringan',
    63: 'Hujan Sedang',
    65: 'Hujan Lebat',
    71: 'Salju Ringan',
    73: 'Salju Sedang',
    75: 'Salju Lebat',
    80: 'Hujan Ringan',
    81: 'Hujan Sedang',
    82: 'Hujan Lebat',
    95: 'Badai Petir',
    96: 'Badai Petir dengan Hujan Es',
    99: 'Badai Petir Kuat'
  };
  return weatherCodes[code] || 'Tidak Diketahui';
}

// Helper function to convert weather code to icon
function getWeatherIcon(code) {
  if (code === 0) return '01d';
  if (code === 1) return '02d';
  if (code === 2) return '03d';
  if (code === 3) return '04d';
  if (code >= 45 && code <= 48) return '50d';
  if (code >= 51 && code <= 55) return '09d';
  if (code >= 61 && code <= 65) return '10d';
  if (code >= 71 && code <= 75) return '13d';
  if (code >= 80 && code <= 82) return '09d';
  if (code >= 95) return '11d';
  return '01d';
}

// Endpoint: Get historical data for chart
app.get('/api/history-chart/:city', async (req, res) => {
  try {
    const { city } = req.params;
    const db = getDb();
    const rows = await db.all(
      'SELECT date, temp_today FROM weather_history WHERE city = ? ORDER BY date DESC LIMIT 7',
      [city]
    );
    res.json(rows.reverse());
  } catch (error) {
    res.status(500).json({ error: 'Database error', message: error.message });
  }
});

// Endpoint: Save prediction
app.post('/api/save-prediction', async (req, res) => {
  try {
    const { 
      city, 
      temp_today, 
      predicted_temp, 
      predicted_rain, 
      humidity, 
      pressure, 
      wind_speed,
      cloud 
    } = req.body;
    
    const db = getDb();
    await db.run(
      `INSERT INTO weather_history 
       (city, temp_today, predicted_temp, predicted_rain, humidity, pressure, wind_speed, cloud) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [city, temp_today, predicted_temp, predicted_rain, humidity, pressure, wind_speed, cloud]
    );
    
    res.json({ success: true, message: 'Prediksi berhasil disimpan!' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save', message: error.message });
  }
});

// Endpoint: Get all history
app.get('/api/history', async (req, res) => {
  try {
    const db = getDb();
    const rows = await db.all(
      'SELECT * FROM weather_history ORDER BY date DESC'
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Database error', message: error.message });
  }
});

// Endpoint: Delete history item
app.delete('/api/history/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = getDb();
    await db.run('DELETE FROM weather_history WHERE id = ?', [id]);
    res.json({ success: true, message: 'Riwayat berhasil dihapus!' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete', message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
