import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import config from './config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const reactAppDir = path.resolve(__dirname, config.reactAppDir);

console.log(`Building React app from: ${reactAppDir}`);

// Check if directory exists
import fs from 'fs';
if (!fs.existsSync(reactAppDir)) {
  console.error(`React app directory not found: ${reactAppDir}`);
  console.error(`Please set REACT_APP_DIR environment variable or update config.js`);
  process.exit(1);
}

// Build React app
const buildProcess = spawn('npm', ['run', 'build'], {
  cwd: reactAppDir,
  stdio: 'inherit',
  shell: true,
  env: {
    ...process.env,
    REACT_APP_DIR: reactAppDir
  }
});

buildProcess.on('error', (err) => {
  console.error('Build error:', err);
  process.exit(1);
});

buildProcess.on('exit', (code) => {
  if (code === 0) {
    console.log('\nBuild completed. Copying files...');
    // Run copy script after build
    const copyProcess = spawn('node', ['copy-build.js'], {
      cwd: __dirname,
      stdio: 'inherit',
      shell: true,
      env: {
        ...process.env,
        REACT_APP_DIR: reactAppDir
      }
    });
    
    copyProcess.on('exit', (copyCode) => {
      process.exit(copyCode);
    });
  } else {
    process.exit(code);
  }
});

