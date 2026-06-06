import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Main function
async function copyBuildFiles() {
  // React app directory - can be changed via environment variable or config
  let REACT_APP_DIR = process.env.REACT_APP_DIR;
  if (!REACT_APP_DIR) {
    try {
      const config = await import('./config.js');
      REACT_APP_DIR = path.join(__dirname, config.default.reactAppDir);
    } catch (e) {
      // Fallback to default if config doesn't exist
      REACT_APP_DIR = path.join(__dirname, 'react-app');
    }
  }
  REACT_APP_DIR = path.resolve(REACT_APP_DIR);
  const projectRoot = __dirname;

  const distDir = path.join(REACT_APP_DIR, 'dist');
  const staticDir = path.join(projectRoot, 'static');
  const rootIndexHtml = path.join(projectRoot, 'index.html');
  const distIndexHtml = path.join(distDir, 'index.html');

  // Check if dist directory exists
  if (!fs.existsSync(distDir)) {
    console.error(`Build directory not found: ${distDir}`);
    console.error('Please build the React app first.');
    process.exit(1);
  }

  // Read the built index.html
  const distHtml = fs.readFileSync(distIndexHtml, 'utf-8');

  // Extract JS and CSS file names using regex (handle both with and without crossorigin)
  const jsMatch = distHtml.match(/src=["']\/assets\/([^"']+\.js)["']/);
  const cssMatch = distHtml.match(/href=["']\/assets\/([^"']+\.css)["']/);

  if (!jsMatch || !cssMatch) {
    console.error('Could not find JS or CSS files in built index.html');
    console.error('JS match:', jsMatch);
    console.error('CSS match:', cssMatch);
    process.exit(1);
  }

  const jsFile = jsMatch[1];
  const cssFile = cssMatch[1];

  console.log(`Found JS file: ${jsFile}`);
  console.log(`Found CSS file: ${cssFile}`);

  // Ensure static directories exist
  const staticJsDir = path.join(staticDir, 'js');
  const staticCssDir = path.join(staticDir, 'css');
  if (!fs.existsSync(staticJsDir)) fs.mkdirSync(staticJsDir, { recursive: true });
  if (!fs.existsSync(staticCssDir)) fs.mkdirSync(staticCssDir, { recursive: true });

  // Extract hash from filenames (format: index.HASH.js or index-HASH.js)
  // Example: index.CLAOPIBc.js -> CLAOPIBc or index-DAqqpeJN.js -> DAqqpeJN
  const jsHashMatch = jsFile.match(/index[.-]([^.]+)\.js/);
  const cssHashMatch = cssFile.match(/index[.-]([^.]+)\.css/);

  if (!jsHashMatch || !cssHashMatch) {
    console.error('Could not extract hash from filenames');
    console.error('JS file:', jsFile);
    console.error('CSS file:', cssFile);
    process.exit(1);
  }

  const jsHash = jsHashMatch[1];
  const cssHash = cssHashMatch[1];

  // Copy JS file
  const srcJs = path.join(distDir, 'assets', jsFile);
  const destJs = path.join(staticJsDir, `main.${jsHash}.js`);
  if (fs.existsSync(srcJs)) {
    fs.copyFileSync(srcJs, destJs);
    console.log(`Copied ${jsFile} to static/js/main.${jsHash}.js`);
  } else {
    console.error(`Source JS file not found: ${srcJs}`);
    process.exit(1);
  }

  // Copy CSS file
  const srcCss = path.join(distDir, 'assets', cssFile);
  const destCss = path.join(staticCssDir, `main.${cssHash}.css`);
  if (fs.existsSync(srcCss)) {
    fs.copyFileSync(srcCss, destCss);
    console.log(`Copied ${cssFile} to static/css/main.${cssHash}.css`);
  } else {
    console.error(`Source CSS file not found: ${srcCss}`);
    process.exit(1);
  }

  // Update root index.html
  let rootHtml = fs.readFileSync(rootIndexHtml, 'utf-8');

  // Replace the script and link tags
  rootHtml = rootHtml.replace(
    /<script defer="defer" src="static\/js\/main\.[^"]+\.js"><\/script>/,
    `<script defer="defer" src="static/js/main.${jsHash}.js"></script>`
  );

  rootHtml = rootHtml.replace(
    /<link href="static\/css\/main\.[^"]+\.css" rel="stylesheet">/,
    `<link href="static/css/main.${cssHash}.css" rel="stylesheet">`
  );

  fs.writeFileSync(rootIndexHtml, rootHtml, 'utf-8');
  console.log('Updated root index.html with new file references');

  console.log('Build copy completed successfully!');
}

// Run the function
copyBuildFiles().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
