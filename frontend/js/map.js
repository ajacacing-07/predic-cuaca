const API_URL = 'http://localhost:3000/api';

// Initialize map centered on Indonesia
const map = L.map('map').setView([-2.5489, 118.0149], 5);

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors',
  maxZoom: 18
}).addTo(map);

// Store markers
let markers = [];
let weatherData = [];

// Major cities in Indonesia
const majorCities = [
  { name: 'Jakarta', lat: -6.2088, lon: 106.8456 },
  { name: 'Surabaya', lat: -7.2575, lon: 112.7521 },
  { name: 'Bandung', lat: -6.9175, lon: 107.6191 },
  { name: 'Medan', lat: 3.5952, lon: 98.6722 },
  { name: 'Semarang', lat: -6.9667, lon: 110.4167 },
  { name: 'Makassar', lat: -5.1477, lon: 119.4327 },
  { name: 'Palembang', lat: -2.9761, lon: 104.7754 },
  { name: 'Yogyakarta', lat: -7.7956, lon: 110.3695 },
  { name: 'Denpasar', lat: -8.6705, lon: 115.2126 },
  { name: 'Malang', lat: -7.9666, lon: 112.6326 }
];

// Get temperature color
function getTempColor(temp) {
  if (temp > 30) return '#ff4444';
  if (temp > 25) return '#ffaa00';
  if (temp > 20) return '#00cc66';
  return '#0099ff';
}

// Get weather icon
function getWeatherIcon(temp, humidity, clouds) {
  if (humidity > 80 || clouds > 60) return '🌧️';
  if (temp > 30) return '☀️';
  if (clouds > 40) return '⛅';
  return '🌤️';
}

// Create custom marker icon
function createWeatherIcon(temp, weatherIcon) {
  const color = getTempColor(temp);
  return L.divIcon({
    className: 'custom-marker',
    html: `<div class="city-marker" style="background: ${color}; color: white;">${weatherIcon}</div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40]
  });
}

// Fetch weather for coordinates
async function fetchWeatherByCoords(lat, lon, cityName = null) {
  try {
    // If no city name, use reverse geocoding
    if (!cityName) {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?latitude=${lat}&longitude=${lon}&count=1&language=id&format=json`
      );
      const geoData = await geoResponse.json();
      cityName = geoData.results?.[0]?.name || 'Lokasi Tidak Diketahui';
    }

    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relativehumidity_2m,pressure_msl,cloudcover,windspeed_10m,weathercode&timezone=Asia/Jakarta`
    );
    
    const data = await response.json();
    const current = data.current;
    
    return {
      name: cityName,
      lat: lat,
      lon: lon,
      temp: current.temperature_2m,
      humidity: current.relativehumidity_2m,
      pressure: current.pressure_msl,
      windSpeed: current.windspeed_10m,
      clouds: current.cloudcover,
      weatherCode: current.weathercode
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    return null;
  }
}

// Add weather marker to map
async function addWeatherMarker(lat, lon, cityName = null) {
  const weather = await fetchWeatherByCoords(lat, lon, cityName);
  
  if (!weather) {
    alert('Gagal mengambil data cuaca untuk lokasi ini');
    return;
  }
  
  weatherData.push(weather);
  
  const weatherIcon = getWeatherIcon(weather.temp, weather.humidity, weather.clouds);
  const icon = createWeatherIcon(weather.temp, weatherIcon);
  
  const marker = L.marker([lat, lon], { icon: icon }).addTo(map);
  
  const popupContent = `
    <div class="weather-popup">
      <h5><i class="fas fa-map-marker-alt"></i> ${weather.name}</h5>
      <div class="temp">${Math.round(weather.temp)}°C</div>
      <div class="details">
        <div><i class="fas fa-tint text-info"></i> Kelembapan: ${weather.humidity}%</div>
        <div><i class="fas fa-wind text-primary"></i> Angin: ${weather.windSpeed} m/s</div>
        <div><i class="fas fa-cloud"></i> Awan: ${weather.clouds}%</div>
        <div><i class="fas fa-compress-arrows-alt"></i> Tekanan: ${weather.pressure} hPa</div>
      </div>
      <button class="btn btn-sm btn-primary mt-2" onclick="viewFullForecast(${lat}, ${lon}, '${weather.name}')">
        <i class="fas fa-chart-line"></i> Lihat Detail
      </button>
    </div>
  `;
  
  marker.bindPopup(popupContent);
  marker.openPopup();
  
  markers.push(marker);
  updateWeatherCards();
}

// Update weather cards display
function updateWeatherCards() {
  const container = document.getElementById('weatherCards');
  
  if (weatherData.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center text-muted">
        <i class="fas fa-map-marked-alt" style="font-size: 3rem;"></i>
        <p class="mt-3">Klik lokasi di peta untuk melihat cuaca</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = weatherData.map(weather => `
    <div class="col-md-4">
      <div class="card weather-card shadow">
        <div class="card-body">
          <h5 class="card-title">
            <i class="fas fa-map-marker-alt text-primary"></i>
            ${weather.name}
          </h5>
          <div class="text-center my-3">
            <div style="font-size: 3rem;">${getWeatherIcon(weather.temp, weather.humidity, weather.clouds)}</div>
            <h2 class="display-4 fw-bold" style="color: ${getTempColor(weather.temp)}">
              ${Math.round(weather.temp)}°C
            </h2>
          </div>
          <div class="weather-detail">
            <i class="fas fa-tint text-info"></i>
            <span>Kelembapan:</span>
            <strong>${weather.humidity}%</strong>
          </div>
          <div class="weather-detail">
            <i class="fas fa-wind text-primary"></i>
            <span>Angin:</span>
            <strong>${weather.windSpeed} m/s</strong>
          </div>
          <div class="weather-detail">
            <i class="fas fa-cloud"></i>
            <span>Awan:</span>
            <strong>${weather.clouds}%</strong>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// View full forecast
function viewFullForecast(lat, lon, cityName) {
  // Store data and redirect to result page
  const weatherInfo = {
    name: cityName,
    coord: { lat, lon },
    // Will be fetched again in result page
  };
  
  // Fetch full data and redirect
  fetch(`${API_URL}/weather/${encodeURIComponent(cityName)}`)
    .then(res => res.json())
    .then(data => {
      sessionStorage.setItem('weatherData', JSON.stringify(data));
      window.location.href = 'result.html';
    })
    .catch(err => {
      console.error('Error:', err);
      alert('Gagal mengambil data lengkap');
    });
}

// Map click event
map.on('click', async (e) => {
  const { lat, lng } = e.latlng;
  await addWeatherMarker(lat, lng);
});

// Use my location button
document.getElementById('useMyLocation').addEventListener('click', () => {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        map.setView([latitude, longitude], 10);
        await addWeatherMarker(latitude, longitude, 'Lokasi Saya');
      },
      (error) => {
        alert('Gagal mendapatkan lokasi Anda. Pastikan izin lokasi diaktifkan.');
        console.error('Geolocation error:', error);
      }
    );
  } else {
    alert('Browser Anda tidak mendukung geolocation');
  }
});

// Show major cities button
document.getElementById('showMajorCities').addEventListener('click', async () => {
  for (const city of majorCities) {
    await addWeatherMarker(city.lat, city.lon, city.name);
  }
  
  // Fit map to show all markers
  if (markers.length > 0) {
    const group = L.featureGroup(markers);
    map.fitBounds(group.getBounds().pad(0.1));
  }
});

// Clear markers button
document.getElementById('clearMarkers').addEventListener('click', () => {
  markers.forEach(marker => map.removeLayer(marker));
  markers = [];
  weatherData = [];
  updateWeatherCards();
  map.setView([-2.5489, 118.0149], 5);
});

// Layer toggles
document.getElementById('showTemperature').addEventListener('change', (e) => {
  // Toggle temperature layer (can be enhanced with heatmap)
  console.log('Temperature layer:', e.target.checked);
});

document.getElementById('showHumidity').addEventListener('change', (e) => {
  // Toggle humidity layer
  console.log('Humidity layer:', e.target.checked);
});

document.getElementById('showWind').addEventListener('change', (e) => {
  // Toggle wind layer
  console.log('Wind layer:', e.target.checked);
});

// Initialize
updateWeatherCards();
