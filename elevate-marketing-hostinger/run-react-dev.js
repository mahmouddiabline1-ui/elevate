import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import config from './config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const reactAppDir = path.resolve(__dirname, config.reactAppDir);

console.log(`Starting React dev server from: ${reactAppDir}`);

// Check if directory exists
import fs from 'fs';
if (!fs.existsSync(reactAppDir)) {
  console.error(`React app directory not found: ${reactAppDir}`);
  console.error(`Please set REACT_APP_DIR environment variable or update config.js`);
  process.exit(1);
}

// Start React dev server
const reactServer = spawn('npm', ['run', 'dev'], {
  cwd: reactAppDir,
  stdio: 'inherit',
  shell: true,
  env: {
    ...process.env,
    REACT_APP_DIR: reactAppDir
  }
});

reactServer.on('error', (err) => {
  console.error('React server error:', err);
  process.exit(1);
});

reactServer.on('exit', (code) => {
  process.exit(code);
});

