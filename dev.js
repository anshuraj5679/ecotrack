#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 EcoTrack Development Mode');
console.log('============================\n');

// Colors for console output
const colors = {
  server: '\x1b[36m', // Cyan
  client: '\x1b[35m', // Magenta
  reset: '\x1b[0m'
};

// Start server
const server = spawn('npm', ['start'], {
  cwd: path.join(__dirname, 'server'),
  stdio: 'pipe',
  shell: true
});

// Start client
const client = spawn('npm', ['start'], {
  cwd: path.join(__dirname, 'client'),
  stdio: 'pipe',
  shell: true
});

// Handle server output
server.stdout.on('data', (data) => {
  const output = data.toString().trim();
  if (output) {
    console.log(`${colors.server}[SERVER]${colors.reset} ${output}`);
  }
});

server.stderr.on('data', (data) => {
  const output = data.toString().trim();
  if (output) {
    console.log(`${colors.server}[SERVER]${colors.reset} ${output}`);
  }
});

// Handle client output
client.stdout.on('data', (data) => {
  const output = data.toString().trim();
  if (output) {
    console.log(`${colors.client}[CLIENT]${colors.reset} ${output}`);
  }
});

client.stderr.on('data', (data) => {
  const output = data.toString().trim();
  if (output) {
    console.log(`${colors.client}[CLIENT]${colors.reset} ${output}`);
  }
});

// Handle process exits
server.on('close', (code) => {
  console.log(`${colors.server}[SERVER]${colors.reset} Exited with code ${code}`);
});

client.on('close', (code) => {
  console.log(`${colors.client}[CLIENT]${colors.reset} Exited with code ${code}`);
});

// Handle Ctrl+C gracefully
process.on('SIGINT', () => {
  console.log('\n\n🛑 Shutting down EcoTrack development server...');
  server.kill('SIGTERM');
  client.kill('SIGTERM');
  
  setTimeout(() => {
    server.kill('SIGKILL');
    client.kill('SIGKILL');
    process.exit(0);
  }, 5000);
});

console.log('📡 Server starting on: http://localhost:5000');
console.log('🌐 Client starting on: http://localhost:3000');
console.log('\nPress Ctrl+C to stop both servers\n');