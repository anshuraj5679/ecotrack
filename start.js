#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🌱 Starting EcoTrack Application...\n');

// Start server
console.log('🔧 Starting server on http://localhost:5000');
const server = spawn('npm', ['start'], {
  cwd: path.join(__dirname, 'server'),
  stdio: ['inherit', 'pipe', 'pipe'],
  shell: true
});

server.stdout.on('data', (data) => {
  console.log(`[SERVER] ${data.toString().trim()}`);
});

server.stderr.on('data', (data) => {
  console.log(`[SERVER] ${data.toString().trim()}`);
});

// Wait a bit for server to start, then start client
setTimeout(() => {
  console.log('⚛️  Starting client on http://localhost:3000');
  const client = spawn('npm', ['start'], {
    cwd: path.join(__dirname, 'client'),
    stdio: ['inherit', 'pipe', 'pipe'],
    shell: true
  });

  client.stdout.on('data', (data) => {
    console.log(`[CLIENT] ${data.toString().trim()}`);
  });

  client.stderr.on('data', (data) => {
    console.log(`[CLIENT] ${data.toString().trim()}`);
  });

  client.on('close', (code) => {
    console.log(`[CLIENT] Process exited with code ${code}`);
    server.kill();
  });
}, 3000);

server.on('close', (code) => {
  console.log(`[SERVER] Process exited with code ${code}`);
});

// Handle Ctrl+C
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down EcoTrack...');
  server.kill();
  process.exit();
});