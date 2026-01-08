const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Create database file in server directory
const dbPath = path.join(__dirname, '..', 'ecotrack.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('✅ Connected to SQLite database');
    initializeTables();
  }
});

// Initialize database tables
function initializeTables() {
  // Create users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      eco_score INTEGER DEFAULT 0,
      badge TEXT DEFAULT 'Green Beginner',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) {
      console.error('Error creating users table:', err.message);
    } else {
      console.log('✅ Users table ready');
    }
  });

  // Create waste_entries table
  db.run(`
    CREATE TABLE IF NOT EXISTS waste_entries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      date DATE NOT NULL,
      wet_waste REAL NOT NULL DEFAULT 0,
      dry_waste REAL NOT NULL DEFAULT 0,
      recyclable_waste REAL NOT NULL DEFAULT 0,
      total_waste REAL NOT NULL DEFAULT 0,
      co2_saved REAL NOT NULL DEFAULT 0,
      landfill_reduced REAL NOT NULL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id),
      UNIQUE(user_id, date)
    )
  `, (err) => {
    if (err) {
      console.error('Error creating waste_entries table:', err.message);
    } else {
      console.log('✅ Waste entries table ready');
    }
  });

  // Insert sample data
  insertSampleData();
}

function insertSampleData() {
  // Check if sample data already exists
  db.get("SELECT COUNT(*) as count FROM users", (err, row) => {
    if (err) {
      console.error('Error checking sample data:', err.message);
      return;
    }
    
    if (row.count === 0) {
      console.log('📝 Inserting sample data...');
      
      // Insert sample users
      const bcrypt = require('bcryptjs');
      const samplePassword = bcrypt.hashSync('password123', 10);
      
      const sampleUsers = [
        ['John Doe', 'john@example.com', samplePassword, 75, 'Recycling Champion'],
        ['Jane Smith', 'jane@example.com', samplePassword, 85, 'Eco Warrior'],
        ['Bob Johnson', 'bob@example.com', samplePassword, 45, 'Green Beginner']
      ];
      
      const insertUser = db.prepare(`
        INSERT INTO users (name, email, password, eco_score, badge) 
        VALUES (?, ?, ?, ?, ?)
      `);
      
      sampleUsers.forEach(user => {
        insertUser.run(user, (err) => {
          if (err) {
            console.log('Sample user already exists or error:', err.message);
          }
        });
      });
      
      insertUser.finalize();
      console.log('✅ Sample data inserted');
    }
  });
}

// Helper functions for database operations
const dbHelpers = {
  // Run a query with parameters
  run: (sql, params = []) => {
    return new Promise((resolve, reject) => {
      db.run(sql, params, function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, changes: this.changes });
        }
      });
    });
  },

  // Get a single row
  get: (sql, params = []) => {
    return new Promise((resolve, reject) => {
      db.get(sql, params, (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  },

  // Get all rows
  all: (sql, params = []) => {
    return new Promise((resolve, reject) => {
      db.all(sql, params, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }
};

module.exports = { db, dbHelpers };