# Core code — The Swarajya Archive

This folder contains the three most important source files for the website, copied from the live project root for easy access.

## Main files

- **index.html** — the website structure and content: navigation, sketchbook stage, research chapters, fort map, message journey, timeline, findings and source sections.
- **app.js** — the interactive behavior: sketchbook page-turn renderer, zoom controls, draggable magnifier, chapter navigation, map interactions, message animation and timeline behavior.
- **styles.css** — the visual design: parchment theme, layout, typography, book styling, animations, responsive behavior and reduced-motion rules.

## Related assets

The live website uses the manuscript SVG files and supporting illustrations stored alongside the root project files. This folder is intended as an easy-to-browse copy of the **major code files**; the published website continues to run from the repository root.

To run the full website locally, open a terminal in the repository root (the folder containing the main `index.html`) and run:

```powershell
python -m http.server 8000
```

Then open http://localhost:8000.

The fort photographs are loaded from Wikimedia Commons, so an internet connection is required for those images.
