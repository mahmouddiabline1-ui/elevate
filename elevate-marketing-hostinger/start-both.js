import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import config from './config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const reactAppDir = path.resolve(__dirname, config.reactAppDir);

console.log('Starting both servers...\n');
console.log(`React app directory: ${reactAppDir}\n`);

// Start static server on port 5500
const staticServer = spawn('node', ['server.js'], {
  cwd: __dirname,
  stdio: 'inherit',
  shell: true
});

// Start React dev server on port 5501
const reactServer = spawn('node', ['run-react-dev.js'], {
  cwd: __dirname,
  stdio: 'inherit',
  shell: true,
  env: {
    ...process.env
  }
});

console.log(`Static server running at http://127.0.0.1:${config.staticPort}/`);
console.log(`React dev server running at http://127.0.0.1:${config.reactPort}/`);
console.log('\nPress Ctrl+C to stop both servers\n');

// Handle process termination
process.on('SIGINT', () => {
  console.log('\nShutting down servers...');
  staticServer.kill();
  reactServer.kill();
  process.exit(0);
});

// Handle errors
staticServer.on('error', (err) => {
  console.error('Static server error:', err);
});

reactServer.on('error', (err) => {
  console.error('React server error:', err);
});

