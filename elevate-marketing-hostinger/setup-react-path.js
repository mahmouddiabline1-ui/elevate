// Setup script to configure React app path
// Run this once to set up the React app directory path

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Check if spark-web-growth-hub exists
const possiblePaths = [
  'spark-web-growth-hub',
  'react-app',
  'app',
  'src-react'
];

let foundPath = null;
for (const dir of possiblePaths) {
  const fullPath = path.join(__dirname, dir);
  if (fs.existsSync(fullPath)) {
    // Check if it has package.json and vite.config.ts (React app indicators)
    if (fs.existsSync(path.join(fullPath, 'package.json')) && 
        fs.existsSync(path.join(fullPath, 'vite.config.ts'))) {
      foundPath = dir;
      break;
    }
  }
}

if (foundPath) {
  // Update config.js
  const configPath = path.join(__dirname, 'config.js');
  let configContent = fs.readFileSync(configPath, 'utf-8');
  
  // Replace the reactAppDir value (handle both formats)
  configContent = configContent.replace(
    /reactAppDir:\s*(process\.env\.REACT_APP_DIR_NAME\s*\|\|\s*)?['"]([^'"]+)['"]/,
    `reactAppDir: process.env.REACT_APP_DIR_NAME || '${foundPath}'`
  );
  
  fs.writeFileSync(configPath, configContent);
  console.log(`✅ Configured React app path to: ${foundPath}`);
  console.log(`   You can change this in config.js if needed.`);
} else {
  console.log('⚠️  Could not automatically detect React app directory.');
  console.log('   Please update config.js manually with your React app folder name.');
  console.log(`   Searched in: ${possiblePaths.join(', ')}`);
}

