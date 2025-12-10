const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
require('dotenv').config();

let db;

async function initDatabase() {
  try {
    db = await open({
      filename: './weather_app.db',
      driver: sqlite3.Database
    });
    
    await db.exec(`
      CREATE TABLE IF NOT EXISTS weather_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date DATETIME DEFAULT CURRENT_TIMESTAMP,
        city VARCHAR(255) NOT NULL,
        temp_today FLOAT NOT NULL,
        predicted_temp FLOAT NOT NULL,
        predicted_rain VARCHAR(100) NOT NULL,
        humidity INT NOT NULL,
        pressure INT NOT NULL,
        wind_speed FLOAT NOT NULL,
        cloud INT DEFAULT 0
      )
    `);
    
    console.log('✅ Database initialized successfully (SQLite)');
  } catch (error) {
    console.error('❌ Database initialization error:', error);
  }
}

function getDb() {
  return db;
}

module.exports = { initDatabase, getDb };
