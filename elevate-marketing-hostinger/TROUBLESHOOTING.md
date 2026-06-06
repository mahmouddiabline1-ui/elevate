# Troubleshooting White Screen Issue

If you're seeing a white screen, follow these steps:

## Step 1: Check Browser Console
1. Open your website in a browser
2. Press **F12** to open Developer Tools
3. Go to the **Console** tab
4. Look for any red error messages
5. Go to the **Network** tab and refresh the page
6. Check if any files show as "404" or "Failed to load"

## Step 2: Verify Files Are Uploaded
Make sure these files exist on your server:
- ✅ `index.html` (in root)
- ✅ `.htaccess` (in root - may be hidden)
- ✅ `static/js/main.58f607b3.js` (check the exact filename)
- ✅ `static/css/main.88d2156d.css` (check the exact filename)
- ✅ `static/media/` folder with images

## Step 3: Check File Permissions
On Hostinger, make sure:
- Files have permission **644**
- Folders have permission **755**
- `.htaccess` file exists and is readable

## Step 4: Test Direct File Access
Try accessing these URLs directly in your browser:
- `https://falcons-marketing.com/static/js/main.58f607b3.js`
- `https://falcons-marketing.com/static/css/main.88d2156d.css`
- `https://falcons-marketing.com/test.html`

If these don't load, the files aren't uploaded correctly.

## Step 5: Common Issues

### Issue: JavaScript file returns 404
**Solution:** The file path might be wrong. Check the exact filename in the `static/js/` folder and update `index.html` if needed.

### Issue: .htaccess not working
**Solution:** 
1. Make sure mod_rewrite is enabled on Hostinger
2. Contact Hostinger support to enable it if needed
3. Try renaming `.htaccess` to `web.config` if using Windows hosting

### Issue: CORS or MIME type errors
**Solution:** Make sure your server is serving `.js` files with `Content-Type: application/javascript`

## Step 6: Alternative - Use HashRouter
If BrowserRouter doesn't work, we can rebuild with HashRouter (uses # in URLs instead of clean URLs).

## Quick Fix Checklist
- [ ] All files uploaded to `public_html`
- [ ] `.htaccess` file is present (enable "show hidden files")
- [ ] File permissions are correct (644 for files, 755 for folders)
- [ ] No JavaScript errors in browser console
- [ ] Static files are accessible via direct URL
- [ ] Browser cache cleared (Ctrl+Shift+R)

