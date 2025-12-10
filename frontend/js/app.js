const API_URL = 'http://localhost:3000/api';

// Handle main weather form (index.html)
document.getElementById('weatherForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const city = document.getElementById('cityInput').value.trim();
  
  if (!city) {
    showError('Mohon masukkan nama kota');
    return;
  }
  
  await searchWeather(city);
});

// Handle location form (input.html - backward compatibility)
document.getElementById('locationForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const city = document.getElementById('cityInput').value.trim();
  
  if (!city) {
    showError('Mohon masukkan nama kota');
    return;
  }
  
  await searchWeather(city);
});

// Quick city buttons
document.querySelectorAll('.quick-city-btn').forEach(btn => {
  btn.addEventListener('click', async (e) => {
    const city = e.currentTarget.getAttribute('data-city');
    document.getElementById('cityInput').value = city;
    await searchWeather(city);
  });
});

// Main search function
async function searchWeather(city) {
  const searchBtn = document.getElementById('searchBtn') || document.getElementById('submitBtn');
  const loadingSpinner = document.getElementById('loadingSpinner');
  const errorAlert = document.getElementById('errorAlert');
  
  if (searchBtn) searchBtn.disabled = true;
  if (loadingSpinner) loadingSpinner.style.display = 'block';
  if (errorAlert) errorAlert.style.display = 'none';
  
  try {
    const response = await fetch(`${API_URL}/weather/${encodeURIComponent(city)}`);
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Kota tidak ditemukan');
    }
    
    const weatherData = await response.json();
    
    // Store data in sessionStorage
    sessionStorage.setItem('weatherData', JSON.stringify(weatherData));
    
    // Redirect to result page
    window.location.href = 'result.html';
    
  } catch (error) {
    showError(error.message || 'Gagal mengambil data cuaca. Pastikan nama kota benar.');
    if (searchBtn) searchBtn.disabled = false;
    if (loadingSpinner) loadingSpinner.style.display = 'none';
  }
}

function showError(message) {
  const errorAlert = document.getElementById('errorAlert');
  const errorMessage = document.getElementById('errorMessage');
  
  if (errorMessage) errorMessage.textContent = message;
  if (errorAlert) {
    errorAlert.style.display = 'block';
    
    setTimeout(() => {
      errorAlert.style.display = 'none';
    }, 5000);
  }
}
