# Project Setup - No Hardcoded Folder References

This project is configured to work without hardcoding the React app folder name. All paths are configurable through `config.js`.

## Quick Start

### 1. Initial Setup (One-time)
```bash
node setup-react-path.js
```
This automatically detects your React app folder and updates the configuration.

### 2. Run Both Servers
```bash
npm run start:both
```
- Static site: `http://127.0.0.1:5500/`
- React app: `http://127.0.0.1:5501/`

### 3. Run Servers Separately

**Static Server (Port 5500):**
```bash
npm start
```

**React Dev Server (Port 5501):**
```bash
npm run react:dev
```

**Build React App:**
```bash
npm run build:react
```

## Configuration

All paths are configured in `config.js`:

```javascript
module.exports = {
  reactAppDir: 'spark-web-growth-hub',  // Change this to your React app folder
  staticPort: 5500,
  reactPort: 5501,
  distDir: 'dist',
  staticDir: 'static'
};
```

### Changing the React App Folder

If you rename or move your React app folder:

1. **Option 1:** Update `config.js`:
   ```javascript
   reactAppDir: 'your-new-folder-name'
   ```

2. **Option 2:** Use environment variable:
   ```bash
   REACT_APP_DIR_NAME=your-new-folder-name npm run react:dev
   ```

3. **Option 3:** Run setup script again:
   ```bash
   node setup-react-path.js
   ```

## Scripts Reference

- `npm start` - Start static server (port 5500)
- `npm run start:both` - Start both servers together
- `npm run react:dev` - Start React dev server (port 5501)
- `npm run build:react` - Build React app and copy to static folder
- `npm run copy:build` - Copy built files to static folder (after manual build)

## File Structure

```
.
├── config.js              # Configuration (no hardcoded paths)
├── copy-build.js          # Copies React build to static/
├── run-react-dev.js       # Runs React dev server
├── run-react-build.js     # Builds React app
├── start-both.js          # Starts both servers
├── setup-react-path.js    # Auto-detects React app folder
├── server.js              # Static server
├── index.html             # Main HTML (uses React build)
├── static/                # React build files copied here
│   ├── js/
│   └── css/
└── [react-app-folder]/    # Your React app (configured in config.js)
    ├── src/
    ├── dist/
    └── package.json
```

## How It Works

1. **No Hardcoded References:** All scripts use `config.js` to get the React app path
2. **Auto-Detection:** `setup-react-path.js` finds your React app automatically
3. **Flexible:** Change folder names without updating scripts
4. **Environment Variables:** Override paths via `REACT_APP_DIR_NAME`

## Troubleshooting

### "React app directory not found"
- Run `node setup-react-path.js` to auto-detect
- Or manually update `config.js` with your React app folder name

### Port conflicts
- Update ports in `config.js`
- Or set environment variables: `STATIC_PORT=5500 REACT_PORT=5501`

### Build files not copying
- Make sure React app is built first: `npm run build:react`
- Check that `dist/` folder exists in your React app directory
