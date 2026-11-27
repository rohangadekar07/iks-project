# Source audit

## Supplied source bundle

- Source bundle: `threeui-source-bundle.txt`
- Project brief: `iks-project-brief.txt`
- Skill notes: `build-sketchbook-skill.md`

## Extracted text files

The following five supporting files were extracted from the supplied source bundle and matched their declared SHA-256 values:

- `src/shaders/landing-pages/LandingPages.tsx`
- `src/shaders/landing-pages/pageTypography.ts`
- `src/shaders/landing-pages/pageRecipes.ts`
- `src/shaders/landing-pages/LandingPageFrame.tsx`
- `src/shaders/threeui.css`

## Original HTML discrepancy

The bundle metadata declares `public/landing-pages/meng-to-sketchbook.html` as 45,528 bytes with source revision SHA prefix `e0330548b1ac`. The HTML code block extractable from the uploaded text is 47,091 bytes without a final newline (47,092 including the added final newline) and has a different SHA-256. It is retained for reference, but is not represented as a byte-exact canonical copy.

## Original binary assets

The source bundle lists 17 assets (14 images and 3 font files) with sizes and SHA-256 values, but only the manifest was included in the upload. The original binary files were not supplied. No fake matching hashes or substitute files are presented as those originals.

## Live implementation

`app.js` adapts the page-turn renderer and interaction system from the extracted Sketchbook source to nine local SVG spreads in `assets/`. The page-turn, drag, zoom, magnifier and pointer-tilt system is retained as the live manuscript interaction. The rest of the IKS site is implemented as accessible HTML/CSS/JS with local SVG illustrations and source-linked research content.
