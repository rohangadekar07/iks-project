# The Hidden Network of Swarajya

A standalone interactive research website for the FY B.Tech Indian Knowledge Systems project:

**The Hidden Network of Swarajya: Intelligence Gathering, Secret Communication, Spies and Information Exchange Between the Forts of Chhatrapati Shivaji Maharaj.**

## Run locally

No npm install or build step is needed. The site uses HTML, CSS and JavaScript directly.

**Windows**

```powershell
cd path\to\swarajya-site
python -m http.server 8000
```

**macOS / Linux**

```bash
cd /path/to/swarajya-site
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser.


## Replace an older local copy

If you already downloaded an earlier version, extract this updated ZIP into a **new folder** or replace the entire old `swarajya-site` folder. Do not copy only `index.html`: the page spreads, stylesheet and JavaScript must stay together.

On Windows PowerShell, from the extracted folder run:

```powershell
python --version
python -m http.server 8000
```

Then visit `http://localhost:8000` and press `Ctrl + F5` once to clear the older cached CSS and JavaScript. Keep the PowerShell window open while browsing.

## Included interactions

- Nine two-page manuscript spreads (SVG) with independent left/right text areas, real modern fort photographs, page turning, page drag, pointer tilt, zoom and draggable magnifier.
- Editorial chapter index with 15 research sections.
- Six-stage hypothetical message-journey explorer.
- Interactive Maharashtra fort map with all ten requested forts, hover/focus details, clickable source notes, individual animated schematic routes and a combined schematic network view.
- Clickable historical timeline.
- Fort administration hierarchy and schematic cross-section.
- Inline numbered citations and a central bibliography.
- Responsive layout and `prefers-reduced-motion` support.

## Content and asset notes

- The central intelligence journey and the map connections are explicitly labelled as illustrative reconstructions, not proven 17th-century routes or documented message deliveries.
- The site distinguishes the Bahirji Naik tradition in later source-based writing from unverified popular mission stories.
- `Akhbarat` is treated as historical news reporting, not automatically as encryption. `Bakhar` is treated as a Marathi prose chronicle tradition, not a secret language. The terms `lakhote-patre` and `zabani` are marked as unverified as formal Maratha intelligence categories in the consulted source set.
- The `Agyapatra` is described as a later text, generally dated to around 1715, not a contemporaneous Shivaji-era office manual.
- Modern fort photographs are sourced from Wikimedia Commons and credited in the captions and `LICENSES.md`. They load from Wikimedia when online. If a remote photograph cannot load, the page shows an unavailable-image treatment rather than substituting a misleading drawing.
- The hero is layered over a modern Raigad Fort photograph. The manuscript layouts and SVG diagrams are local assets; diagrams are explicitly labelled as schematic where they are not depictions of a specific fort or historical event.

## Reference-source preservation and limitations

The original supplied ThreeUI source bundle and IKS brief are preserved under `reference-source/`. The five extracted supporting source files (`LandingPages.tsx`, `pageTypography.ts`, `pageRecipes.ts`, `LandingPageFrame.tsx` and `threeui.css`) match the hashes declared in the bundle.

The original Sketchbook HTML is also extracted to `landing-pages/meng-to-sketchbook.html`, but **it does not match the byte count/hash claimed by the supplied bundle**. The bundle says 45,528 bytes and SHA prefix `e0330548b1ac`; the extracted text is 47,091 bytes without the final newline (47,092 including the added final newline). The bundle also lists 17 binary Sketchbook assets, but those binaries were not included in the uploaded text source. Therefore this project does not claim to provide a byte-exact original HTML file or the original 17 asset binaries.

The live Swarajya website uses the page-turn renderer and interaction logic from the supplied HTML source, adapted to original local SVG manuscript spreads. It is a standalone static site because no existing React/Vite project scaffold was supplied.


## Visual refresh

The nine sketchbook spreads are independent two-page SVG layouts. Long paragraphs and image captions are line-wrapped within each page's safe area; left-page text and right-page photography have separate bounds, so neither should cross the centre gutter. The old flattened PNG spreads have been removed. Modern fort photographs are layered as ordinary HTML images from Wikimedia Commons, with source records and licences in `LICENSES.md`. An internet connection is required for those remote photographs.

A reduced-motion fallback is retained. Motion includes a page-book entrance, scroll progress indicator, pointer-light parallax, staggered section reveals, photo-card lift and zoom, map-pin breathing, animated route drawing and the original curved page-turn interaction.

## Version 3 — chapter navigation

The fixed parchment masthead now includes a horizontally scrollable folio index linking to every major page part: cover, research index, illustrated plates, all 15 chapters, and bibliography. The active folio updates as the visitor scrolls, and the active tab is brought into view automatically. The navigation is touch-scrollable on mobile, keyboard-focusable, and respects reduced-motion preferences.
