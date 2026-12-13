PLANET NOVA - First Prototype

Files:
- index.html: game page
- game.js: 3D scene and controls (Three.js loaded from CDN)
- style.css: mobile-friendly interface
- manifest.json: installable web app metadata
- service-worker.js: caches core files and Three.js after first online load

GitHub Pages deployment:
1. Create a new PUBLIC repository named planet-nova.
2. Upload all files in this folder to the repository root (not the ZIP itself).
3. Open Settings > Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select branch main and folder /(root), then Save.
6. Wait for the published URL shown on the Pages screen.

Important: Open the published game once while online so the service worker can cache files. Offline support is a basic prototype; test by opening it once online, then switching off internet and reloading. Three.js is cached on first successful load.
