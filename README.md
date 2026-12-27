# Deepak Suiwal — Motion Portfolio

Five-page static motion portfolio featuring a portrait introduction, scroll progress indicator, cross-page transitions, a native video dialog, and an interactive Postframe demo.

---

## Overview

`deepak-portfolio-motion` explores clean, responsive web motion and multi-page transitions built purely with semantic HTML, modern CSS, and lightweight vanilla JavaScript—with zero build step required.

## Features

- Five coordinated static HTML pages inside `site/`
- Scroll progress bar and smooth cross-page transitions (`style.css` & `motion.js`)
- Accessibility-first motion respecting `prefers-reduced-motion`
- Native HTML video dialog (`reel.mp4`, 16-second silent showcase) and interactive Postframe demo
- Bundled Inter font license (`site/OFL.txt`)

## Technology Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript

## How It Works

All pages share unified navigation, `style.css`, and `motion.js` inside `site/`. Animations automatically adapt or disable based on the visitor's OS reduced-motion setting.

## Local Preview & Usage

Run a local static server from the repository root:

```bash
python3 -m http.server 3000 --directory site
```

Open `http://localhost:3000` in your browser. To deploy, publish the entire `site/` directory preserving relative paths.

## Project Status

- **Status:** Active static portfolio showcase

## Contributing & License

- **Contributions:** Issues and UI/motion feedback are welcome.
- **License:** Inter font license is included at `site/OFL.txt`; no repository-wide code license is currently specified.
