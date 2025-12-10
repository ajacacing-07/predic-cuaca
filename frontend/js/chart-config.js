const API_URL = 'http://localhost:3000/api';
let weatherChart = null;

// Load weather data from sessionStorage
const weatherData = JSON.parse(sessionStorage.getItem('weatherData'));

if (!weatherData) {
  window.location.href = 'index.html';
} else {
  displayWeatherData(weatherData);
  
  // Display forecast if available
  if (weatherData.forecast && weatherData.forecast.daily) {
    displayForecast(weatherData.forecast.daily);
  }
}

function displayWeatherData(data) {
  // Display city name
  document.getElementById('cityName').textContent = `${data.name}, ${data.sys.country}`;
  
  // Current weather
  document.getElementById('currentTemp').textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById('weatherDesc').textContent = data.weather[0].description;
  document.getElementById('windSpeed').textContent = `${data.wind.speed} m/s`;
  document.getElementById('humidity').textContent = `${data.main.humidity}%`;
  document.getElementById('pressure').textContent = `${data.main.pressure} hPa`;
  document.getElementById('cloudiness').textContent = `${data.clouds.all}%`;
  
  // Set weather icon
  const iconCode = data.weather[0].icon;
  const iconMap = {
    '01d': 'fa-sun',
    '01n': 'fa-moon',
    '02d': 'fa-cloud-sun',
    '02n': 'fa-cloud-moon',
    '03d': 'fa-cloud',
    '03n': 'fa-cloud',
    '04d': 'fa-cloud',
    '04n': 'fa-cloud',
    '09d': 'fa-cloud-showers-heavy',
    '09n': 'fa-cloud-showers-heavy',
    '10d': 'fa-cloud-sun-rain',
    '10n': 'fa-cloud-moon-rain',
    '11d': 'fa-bolt',
    '11n': 'fa-bolt',
    '13d': 'fa-snowflake',
    '13n': 'fa-snowflake',
    '50d': 'fa-smog',
    '50n': 'fa-smog'
  };
  
  document.getElementById('weatherIcon').className = `fas ${iconMap[iconCode] || 'fa-sun'} weather-icon-large`;
  
  // Prediction algorithm
  const currentTemp = data.main.temp;
  const humidity = data.main.humidity;
  const cloudiness = data.clouds.all;
  
  // Get historical average (simplified - using current temp as base)
  const avgHistoricalTemp = currentTemp;
  
  // Predict tomorrow's temperature
  const predictedTemp = (currentTemp * 0.7) + (avgHistoricalTemp * 0.3);
  document.getElementById('predictedTemp').textContent = `${Math.round(predictedTemp)}°C`;
  
  // Predict rain
  let rainPrediction;
  let predictedIconClass;
  
  if (humidity > 80 || cloudiness > 60) {
    rainPrediction = "Kemungkinan Hujan";
    predictedIconClass = "fa-cloud-rain text-info";
  } else {
    rainPrediction = "Cerah / Berawan";
    predictedIconClass = "fa-cloud-sun text-warning";
  }
  
  document.getElementById('rainPrediction').innerHTML = `<i class="fas ${predictedIconClass.split(' ')[0]} me-2"></i><strong>${rainPrediction}</strong>`;
  document.getElementById('predictedIcon').className = `fas ${predictedIconClass}`;
  
  // Load chart
  loadWeatherChart(data.name);
  
  // Save button handler
  document.getElementById('saveBtn').addEventListener('click', async () => {
    await savePrediction({
      city: data.name,
      temp_today: currentTemp,
      predicted_temp: predictedTemp,
      predicted_rain: rainPrediction,
      humidity: humidity,
      pressure: data.main.pressure,
      wind_speed: data.wind.speed,
      cloud: cloudiness
    });
  });
}

async function loadWeatherChart(city) {
  try {
    const response = await fetch(`${API_URL}/history-chart/${encodeURIComponent(city)}`);
    const historyData = await response.json();
    
    let labels, temperatures;
    
    if (historyData.length > 0) {
      labels = historyData.map(item => new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }));
      temperatures = historyData.map(item => item.temp_today);
    } else {
      // Generate sample data for demo
      labels = ['6 hari lalu', '5 hari lalu', '4 hari lalu', '3 hari lalu', '2 hari lalu', 'Kemarin', 'Hari ini'];
      const currentTemp = weatherData.main.temp;
      temperatures = [
        currentTemp - 3,
        currentTemp - 2,
        currentTemp - 1,
        currentTemp + 1,
        currentTemp - 1,
        currentTemp + 2,
        currentTemp
      ];
    }
    
    const ctx = document.getElementById('weatherChart').getContext('2d');
    
    if (weatherChart) {
      weatherChart.destroy();
    }
    
    weatherChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Suhu (°C)',
          data: temperatures,
          borderColor: '#3A82F7',
          backgroundColor: 'rgba(58, 130, 247, 0.1)',
          tension: 0.4,
          fill: true,
          pointRadius: 4,
          pointHoverRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: false,
            ticks: {
              callback: function(value) {
                return value + '°C';
              }
            }
          }
        }
      }
    });
  } catch (error) {
    console.error('Error loading chart:', error);
  }
}

async function savePrediction(data) {
  try {
    const response = await fetch(`${API_URL}/save-prediction`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    
    const result = await response.json();
    
    if (result.success) {
      const successAlert = document.getElementById('successAlert');
      const successMessage = document.getElementById('successMessage');
      
      successMessage.textContent = result.message;
      successAlert.style.display = 'block';
      
      document.getElementById('saveBtn').disabled = true;
      document.getElementById('saveBtn').innerHTML = '<i class="fas fa-check me-2"></i>Tersimpan';
      
      setTimeout(() => {
        successAlert.style.display = 'none';
      }, 5000);
    }
  } catch (error) {
    console.error('Error saving prediction:', error);
    alert('Gagal menyimpan prediksi');
  }
}

// Display forecast data
function displayForecast(dailyData) {
  const today = new Date().toISOString().split('T')[0];
  const todayIndex = dailyData.findIndex(day => day.date === today);
  
  // Split into historical and forecast
  const historical = dailyData.slice(0, todayIndex);
  const forecast = dailyData.slice(todayIndex + 1);
  
  // Display forecast cards (next 7 days)
  const forecastContainer = document.getElementById('forecastCards');
  if (forecastContainer && forecast.length > 0) {
    forecastContainer.innerHTML = forecast.map((day, index) => {
      const date = new Date(day.date);
      const dayName = date.toLocaleDateString('id-ID', { weekday: 'long' });
      const dateStr = date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
      
      return `
        <div class="col-md-3 col-sm-6">
          <div class="card forecast-card h-100 ${index === 0 ? 'border-primary' : ''}">
            <div class="card-body text-center">
              <h6 class="fw-bold ${index === 0 ? 'text-primary' : ''}">${index === 0 ? 'Besok' : dayName}</h6>
              <p class="text-muted small mb-2">${dateStr}</p>
              <div class="weather-icon-forecast mb-2">${getWeatherEmoji(day.weathercode)}</div>
              <p class="mb-1 small text-muted">${day.description}</p>
              <div class="temp-range">
                <span class="temp-max text-danger fw-bold">${Math.round(day.temp_max)}°</span>
                <span class="mx-1">/</span>
                <span class="temp-min text-primary">${Math.round(day.temp_min)}°</span>
              </div>
              <div class="mt-2 small">
                <div><i class="fas fa-tint text-info"></i> ${day.precipitation} mm</div>
                <div><i class="fas fa-wind text-secondary"></i> ${day.wind_speed} m/s</div>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
  
  // Display historical cards (past 7 days)
  const historicalContainer = document.getElementById('historicalCards');
  if (historicalContainer && historical.length > 0) {
    historicalContainer.innerHTML = historical.reverse().map(day => {
      const date = new Date(day.date);
      const dayName = date.toLocaleDateString('id-ID', { weekday: 'short' });
      const dateStr = date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
      
      return `
        <div class="col-md-3 col-sm-6">
          <div class="card forecast-card h-100 bg-light">
            <div class="card-body text-center">
              <h6 class="fw-bold">${dayName}</h6>
              <p class="text-muted small mb-2">${dateStr}</p>
              <div class="weather-icon-forecast mb-2">${getWeatherEmoji(day.weathercode)}</div>
              <p class="mb-1 small text-muted">${day.description}</p>
              <div class="temp-range">
                <span class="temp-max text-danger fw-bold">${Math.round(day.temp_max)}°</span>
                <span class="mx-1">/</span>
                <span class="temp-min text-primary">${Math.round(day.temp_min)}°</span>
              </div>
              <div class="mt-2 small">
                <div><i class="fas fa-tint text-info"></i> ${day.precipitation} mm</div>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
  
  // Display forecast table
  const tableBody = document.getElementById('forecastTableBody');
  if (tableBody && forecast.length > 0) {
    tableBody.innerHTML = forecast.map(day => {
      const date = new Date(day.date);
      const dateStr = date.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });
      
      return `
        <tr>
          <td>${dateStr}</td>
          <td>
            <span style="font-size: 1.5rem;">${getWeatherEmoji(day.weathercode)}</span>
            ${day.description}
          </td>
          <td><span class="badge bg-danger">${Math.round(day.temp_max)}°C</span></td>
          <td><span class="badge bg-primary">${Math.round(day.temp_min)}°C</span></td>
          <td>${day.precipitation} mm</td>
          <td>${day.wind_speed} m/s</td>
        </tr>
      `;
    }).join('');
  }
}

// Get weather emoji based on weather code
function getWeatherEmoji(code) {
  if (code === 0) return '☀️';
  if (code === 1) return '🌤️';
  if (code === 2) return '⛅';
  if (code === 3) return '☁️';
  if (code >= 45 && code <= 48) return '🌫️';
  if (code >= 51 && code <= 55) return '🌦️';
  if (code >= 61 && code <= 65) return '🌧️';
  if (code >= 71 && code <= 75) return '🌨️';
  if (code >= 80 && code <= 82) return '🌧️';
  if (code >= 95) return '⛈️';
  return '🌤️';
}
