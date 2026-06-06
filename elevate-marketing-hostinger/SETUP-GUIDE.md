# Setup Guide - Static Site + React App

This project has two parts that can run independently:

1. **Static Site** - Runs on `http://127.0.0.1:5500/` (port 5500)
2. **React App** - Runs on `http://127.0.0.1:5501/` (port 5501)

## Quick Start

### Option 1: Run Both Servers Together
```bash
npm run start:both
```
This will start:
- Static server on port 5500
- React dev server on port 5501

### Option 2: Run Servers Separately

**Static Server (Port 5500):**
```bash
npm start
# or
node server.js
```

**React Dev Server (Port 5501):**
```bash
cd spark-web-growth-hub
npm run dev
```

## Building the React App for Static Site

When you make changes to the React app, you need to rebuild it so the static site gets the updated files:

```bash
npm run build:react
```

Or manually:
```bash
cd spark-web-growth-hub
npm run build
```

The build process will:
1. Build the React app
2. Copy the built files to the `static/` folder
3. Update `index.html` with the correct file references

## Troubleshooting

### Static site shows loading screen but nothing appears

1. **Rebuild the React app:**
   ```bash
   npm run build:react
   ```

2. **Check browser console** for JavaScript errors

3. **Verify files exist:**
   - Check that `static/js/main.*.js` exists
   - Check that `static/css/main.*.css` exists
   - Verify `index.html` references the correct filenames

### React dev server won't start

1. **Install dependencies:**
   ```bash
   cd spark-web-growth-hub
   npm install
   ```

2. **Check if port 5501 is available:**
   - The React app is configured to run on port 5501
   - If the port is in use, you can change it in `spark-web-growth-hub/vite.config.ts`

### Port conflicts

- Static server: Port 5500 (configured in `server.js`)
- React dev server: Port 5501 (configured in `spark-web-growth-hub/vite.config.ts`)

If you need to change ports, update the respective configuration files.

## File Structure

```
.
├── index.html              # Main HTML file (uses React build from static/)
├── server.js               # Static server (port 5500)
├── static/                 # React build files copied here
│   ├── js/
│   │   └── main.*.js       # React app bundle
│   └── css/
│       └── main.*.css      # React app styles
└── spark-web-growth-hub/   # React app source
    ├── src/                # React source code
    ├── dist/               # React build output
    ├── copy-build.js       # Script to copy build to static/
    └── vite.config.ts      # Vite config (port 5501)
```

## Development Workflow

1. **For React development:**
   - Run `cd spark-web-growth-hub && npm run dev`
   - Access at `http://127.0.0.1:5501/`
   - Make changes to React code
   - Changes hot-reload automatically

2. **For static site updates:**
   - Make changes to `index.html` or static assets
   - Run `npm start` to serve on port 5500
   - Access at `http://127.0.0.1:5500/`

3. **To update static site with React changes:**
   - Build React app: `npm run build:react`
   - Restart static server: `npm start`
   - Refresh browser
