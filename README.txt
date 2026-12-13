PLANET NOVA — FIRST CITY ESCAPE PROTOTYPE

Files:
- index.html
- game.js
- style.css
- manifest.json
- service-worker.js

UPLOAD:
1. Open your GitHub repository named planet-nova.
2. Add file > Upload files.
3. Upload the CONTENTS of this folder to the repository root.
4. Replace same-named older files.
5. Commit changes.
6. Settings > Pages > Deploy from a branch > main > /(root) > Save.

Open the GitHub Pages URL after deployment.

CONTROLS:
- On-screen arrows: move
- RUN: move faster
- INTERACT near the rocket: add fuel in 25% steps
- INTERACT again at 100% fuel: launch
- Keyboard: WASD / arrow keys, Shift to run, Space to interact

NOTES:
This is a lightweight procedural 3D prototype, not photorealistic AAA art.
Three.js is loaded from a CDN, so the first load needs internet. The service
worker caches the local game files, but full offline operation is not guaranteed
because the 3D library is external. A later build can bundle the library locally.
