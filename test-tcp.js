const net = require('net');
const url = require('url');

const connectionString = 'postgresql://postgres:vibe-demo@db.jmrudwuqcsakogtdwbfj.supabase.co:5432/postgres';
const params = url.parse(connectionString);

console.log(`Testing connection to ${params.hostname}:${params.port}`);

const socket = new net.Socket();
socket.setTimeout(5000);

socket.on('connect', () => {
  console.log('TCP connection established successfully!');
  socket.destroy();
});

socket.on('timeout', () => {
  console.log('Connection timed out');
  socket.destroy();
});

socket.on('error', (err) => {
  console.log('Connection error:', err.message);
});

socket.connect(params.port, params.hostname);
