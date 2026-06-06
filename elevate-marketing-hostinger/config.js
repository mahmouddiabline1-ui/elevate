// Configuration file for project paths
// This allows changing the React app location without hardcoding folder names
// Update reactAppDir to point to your React app folder

export default {
  // React app directory path (relative to project root)
  // Change this to match your React app folder name
  reactAppDir: process.env.REACT_APP_DIR_NAME || 'spark-web-growth-hub',
  
  // Server ports
  staticPort: 5500,
  reactPort: 5501,
  
  // Build directories
  distDir: 'dist',
  staticDir: 'static'
};

