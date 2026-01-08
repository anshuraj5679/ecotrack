#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🌱 EcoTrack Setup Script');
console.log('========================\n');

// Check if Node.js version is compatible
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion < 14) {
  console.error('❌ Node.js version 14 or higher is required');
  console.error(`Current version: ${nodeVersion}`);
  process.exit(1);
}

console.log(`✅ Node.js version: ${nodeVersion}`);

// Install root dependencies
console.log('\n📦 Installing root dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Root dependencies installed');
} catch (error) {
  console.error('❌ Failed to install root dependencies');
  process.exit(1);
}

// Install server dependencies
console.log('\n🔧 Installing server dependencies...');
try {
  execSync('cd server && npm install', { stdio: 'inherit', shell: true });
  console.log('✅ Server dependencies installed');
} catch (error) {
  console.error('❌ Failed to install server dependencies');
  process.exit(1);
}

// Install client dependencies
console.log('\n⚛️ Installing client dependencies...');
try {
  execSync('cd client && npm install', { stdio: 'inherit', shell: true });
  console.log('✅ Client dependencies installed');
} catch (error) {
  console.error('❌ Failed to install client dependencies');
  process.exit(1);
}

// Check if .env file exists
const envPath = path.join(__dirname, 'server', '.env');
if (fs.existsSync(envPath)) {
  console.log('✅ Environment file found');
} else {
  console.log('⚠️  Environment file not found - please check server/.env');
}

console.log('\n🎉 Setup Complete!');
console.log('\nNext steps:');
console.log('1. Set up your Supabase database using database-setup.sql');
console.log('2. Run: npm start (to start both server and client)');
console.log('3. Open: http://localhost:3000');
console.log('\nAvailable commands:');
console.log('- npm start       : Start both server and client');
console.log('- npm run server  : Start only server');
console.log('- npm run client  : Start only client');
console.log('- npm run build   : Build client for production');