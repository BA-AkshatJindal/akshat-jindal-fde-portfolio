# Akshat Jindal — Forward Deployed Engineer Portfolio

Static portfolio website ready for **GitHub Pages** deployment.

## Structure
- `index.html` — Single-page layout separating **Work Experience Projects** and **Personal Learning & R&D Projects**, with downloadable Resume & Universal Cover Letter PDFs.
- `styles.css` — Responsive dark/light theme.
- `script.js` — All project case studies (`WORK_PROJECTS` and `PERSONAL_PROJECTS`) in one clean JS array so adding screenshots, GitHub repo links, or live demo URLs is a 1-line edit.
- `assets/` — Compiled PDF Resume, Cover Letter, and `screenshots/` folder.

## How to Add Screenshots & Links Later
1. Drop your sanitized PNG/JPG screenshots into `assets/screenshots/`.
2. Open `script.js` and update `screenshot`, `repoUrl`, or `demoUrl` on any project object.
3. Commit and push to GitHub — GitHub Pages updates automatically.
