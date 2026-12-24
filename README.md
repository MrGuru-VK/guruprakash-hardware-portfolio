# Guruprakash V K — Engineering Portfolio

A responsive, multi-page static portfolio built with HTML, CSS and vanilla JavaScript. The visual direction is industrial/futuristic, with a dark interface and cyan accents.

## Run locally
No build tools or package installation are required. Open `index.html` in a browser, or run a local server from this directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Structure

```text
guru-engineering-portfolio/
├── index.html
├── README.md
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── favicon.svg
└── projects/
    ├── wildlife-detection.html
    ├── surface-watcher.html
    ├── smart-watcher.html
    ├── automated-roof.html
    ├── theft-detection.html
    └── gas-detection.html
```

## Before publishing — personalize these items

1. Add your own project photos and demo videos. The geometric project artwork is a temporary visual placeholder, not a photograph of your actual builds.
2. Add the correct GitHub repository link to each project page.
3. Replace generic implementation prompts on project pages with your actual architecture, design decisions, test procedure and results.
4. Confirm the public contact details and profile URLs.
5. Add a PDF copy of your resume and link it from the home page if desired.
6. Check every project statement for technical accuracy. Do not publish unmeasured performance claims.

## Deploy with GitHub Pages

1. Create a GitHub repository named `guru-engineering-portfolio` (or use `MrGuru-VK.github.io` for a user site).
2. Upload all files and folders, preserving the directory structure.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for the Pages deployment and open the published URL shown in Settings → Pages.

For a user-site URL (`https://MrGuru-VK.github.io`), the repository must be named exactly `MrGuru-VK.github.io`. A normal repository name will publish under `https://MrGuru-VK.github.io/guru-engineering-portfolio/`.

## Notes
- This site is static. No backend or database is required.
- The Google Fonts import needs internet access; fallback fonts are configured.
- All project detail copy is based on the supplied resume and deliberately leaves unverified implementation details for you to complete.
#