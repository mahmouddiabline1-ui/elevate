# Hostinger Upload Instructions

This folder contains a static HTML/CSS/JS version of your React application, ready to upload to Hostinger.

## Files Structure

- `index.html` - Main HTML file
- `static/` - Contains all CSS, JavaScript, and media files
- `.htaccess` - Apache configuration for React Router (client-side routing)
- Other assets (favicons, logos, manifest, etc.)

## How to Upload to Hostinger

1. **Access your Hostinger File Manager or use FTP**
   - Log in to your Hostinger control panel
   - Navigate to File Manager or use an FTP client (FileZilla, etc.)

2. **Upload all files**
   - Go to your domain's `public_html` folder (or `htdocs` depending on your setup)
   - Upload ALL files and folders from this directory to `public_html`
   - Make sure to preserve the folder structure (especially the `static` folder)

3. **Important Notes**
   - The `.htaccess` file is required for React Router to work properly
   - Make sure hidden files are visible when uploading (the `.htaccess` file starts with a dot)
   - All files should be uploaded, including:
     - index.html
     - static/ folder (with all subfolders: css, js, media)
     - .htaccess
     - favicon.ico, favicon.png
     - logo192.png, logo512.png
     - manifest.json
     - robots.txt
     - asset-manifest.json

4. **Verify the upload**
   - Visit your domain in a browser
   - The site should load correctly
   - Test navigation to ensure React Router is working

## Troubleshooting

- If you get a 404 error on routes (like `/auth` or `/booking`), make sure the `.htaccess` file was uploaded correctly
- If assets don't load, verify the `static` folder structure is intact
- Clear your browser cache if you see old content

