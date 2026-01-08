const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Initialize database
require('./config/database');

const authRoutes = require('./routes/auth');
const wasteRoutes = require('./routes/waste');
const leaderboardRoutes = require('./routes/leaderboard');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));
app.use(express.json());

// Add request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/waste', wasteRoutes);
app.use('/api/leaderboard', leaderboardRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'EcoTrack API is running!',
    timestamp: new Date().toISOString(),
    database: 'SQLite (Local)',
    environment: {
      nodeVersion: process.version,
      port: PORT
    }
  });
});

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ message: 'Test endpoint working!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Database: SQLite (Local)`);
  console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
});