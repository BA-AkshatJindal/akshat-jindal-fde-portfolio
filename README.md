# Akshat Jindal — Portfolio Site

[![Site Checks](https://github.com/BA-AkshatJindal/akshat-jindal-fde-portfolio/actions/workflows/site-check.yml/badge.svg)](https://github.com/BA-AkshatJindal/akshat-jindal-fde-portfolio/actions/workflows/site-check.yml)

Static single-page portfolio hosted on **GitHub Pages**:
https://ba-akshatjindal.github.io/akshat-jindal-fde-portfolio/

## Structure
- `index.html` — Single-page layout with Overview, How I Deliver, Case Studies (5), Personal Projects (3), Experience & Education, and Contact sections, plus Open Graph preview tags and an inline SVG favicon.
- `styles.css` — Multi-tone responsive editorial layout with mobile breakpoints and `prefers-reduced-motion` support.
- `script.js` — Holds `WORK_PROJECTS` and `PERSONAL_PROJECTS` data, renders project cards, gallery tabs, screenshot lightbox, case-study modals, copy-email buttons, and mobile navigation.
- `scripts/check_site.py` — Automated checker for local assets, HTML metadata, anchors, DOM IDs, CSS braces/variables, project counts, and external URLs.
- `.github/workflows/site-check.yml` — Runs `node --check script.js` and `python3 scripts/check_site.py --check-urls` on every push, pull request, and weekly on Mondays.
- `assets/` — Resume PDF, `hero_illustration.jpg` (used for social link previews), and `screenshots/`.

## Local Preview & Checks
Run a quick static server from this folder and open `http://localhost:8000`:

```bash
python3 -m http.server 8000
```

Run the automated checks locally before pushing:

```bash
python3 scripts/check_site.py
```

Add `--check-urls` to also verify external GitHub and live site links:

```bash
python3 scripts/check_site.py --check-urls
```

## Editing Projects
1. Add sanitized PNG/JPG screenshots into `assets/screenshots/`.
2. Update the matching object inside `WORK_PROJECTS` or `PERSONAL_PROJECTS` in `script.js`:
   - `role`, `problem`, `steps`, `businessImpact`, `stack`, `kpis`
   - `gallery` for screenshot tabs
   - `links` for public GitHub/demo URLs
3. Update the `?v=` query parameter on `styles.css` and `script.js` in `index.html` after edits, then commit and push to `main`.
