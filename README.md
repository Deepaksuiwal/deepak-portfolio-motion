# Deepak Suiwal — Motion Portfolio

Five static pages with a portrait introduction, scroll progress, cross-page transitions, a native video dialog and an interactive Postframe demo.

## Local preview

Run `python3 -m http.server 3000 --directory site` from this folder and open http://localhost:3000. Deploy the contents of `site/` together, preserving the relative paths. No build or API keys are needed.

## Editing

- Each page has its own HTML file. Keep the navigation in sync across the five pages.
- Shared layout and motion live in `style.css` and `motion.js`. Reduced motion follows the device preference.
- `reel.mp4` is a silent 16-second video. It shows a fictional scheduling conversation, the Postframe editor and the portfolio address. It loads on request.
- The Inter font license is included in `site/OFL.txt`.
