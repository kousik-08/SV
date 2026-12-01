# Troubleshooting Guide - SV Dynamic Constro

## Common Issues & Solutions

### 1. "HTTP 404 After Running Server"
**Problem:** Vite starts, but `http://localhost:5173/` returns 404.
**Solution:**
- Make sure the terminal is in the project root (the folder containing `package.json`).
- Confirm the project root contains `index.html` and that it loads `/src/main.jsx`.
- Confirm `src/main.jsx` mounts the app into the `#root` element.
- Open the exact URL and port shown by Vite's `Local:` line.

### 2. "Page Not Found on Refresh"
**Problem:** A nested page URL returns 404 after refresh.
**Solution:**
- Vite's dev server already serves the SPA entry point for client-side routes by default.
- Make sure the project root has a valid `index.html`. A `historyApiFallback` setting is not needed in `vite.config.ts`.
- If the issue occurs only in a production deployment, configure that host to serve `index.html` for client-side routes.

### 3. "Local: http://localhost:5173/ Not Found"
**Problem:** URL says 5173 but site won't load.
**Solution:**
- Check terminal for actual port Vite assigned
- Vite auto-assigns port if 5173 is busy
- Look for "Local:" line in terminal output
- Use the port shown (may be 5174, 5175, etc.)

### 4. "Nothing Happens After npm run dev"
**Problem:** Terminal shows Vite starting but no browser window opens.
**Solution:**
- Open browser manually to http://localhost:5173/
- Check terminal output for the "Local:" URL
- Ensure no other process is using port 5173

### 5. "Module Not Found" Errors
**Problem:** Red errors in terminal about missing modules.
**Solution:**
- Run `npm install` to ensure all dependencies are installed
- Check that package.json has all required packages
- Restart the dev server after install

### 6. "Port Already in Use" Error
**Problem:** Vite can't start because port 5173/5174 is busy.
**Solution:**
- Kill the process using the port
- Or run `npm run dev -- --port 5176` to specify a different port
- Or just let Vite auto-assign the next available port

### 7. "Dependencies Not Installed" Error
**Problem:** Errors about missing modules (rollup, tailwind, etc.).
**Solution:**
- Run `npm install` in the project directory
- Wait for all packages to install (may take 1-2 minutes)
- Restart the dev server

### 8. "PostCSS Config Error"
**Problem:** Failed to load PostCSS config.
**Solution:**
- This was resolved in the project setup
- The vite.config.ts now has `css: { postcss: false }`
- If errors persist, reinstall dependencies: `npm install && npm run build`

## Project-Specific Notes

### Port Configuration
- Vite automatically assigns the next available port
- If 5173 is busy, it will use 5174, 5175, etc.
- Check terminal output for the actual URL
- Or specify: `npm run dev -- --port 5173`

### Development Server Commands
```bash
# Start dev server (auto-assigns port)
npm run dev

# Start on specific port
npm run dev -- --port 5173

# Build for production
npm run build
```

### File Structure
All project files are in `C:\Users\kousi\Downloads\SV\SV_Dynamic_Construe\`:
- `src/data/mockData.js` - Centralized all content
- `src/components/` - All 7 page components
- `src/styles/globals.css` - Custom animations/variables
- `package.json` - Dependencies and scripts
- `tailwind.config.js` - Color palette
- `vite.config.ts` - Vite + React config

### Customization
To update content:
1. Edit `src/data/mockData.js`
2. Replace image URLs marked `// REPLACE IMAGE URL HERE`
3. Update project listings, stats, testimonials, about section
4. Run `npm run dev` to see changes live

### Browser Compatibility
- Works in Chrome, Firefox, Safari, Edge
- Responsive: desktop, tablet, mobile
- Requires JavaScript enabled

## Need More Help?
- Check the terminal output for specific error messages
- Ensure `npm install` was run successfully
- Verify all files are in the correct directories
- The project is fully built and functional - most issues are just refresh/routing related