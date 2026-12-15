# 3D Chemistry Practical Lab

A browser-based 3D chemistry education website for exploring molecular structures interactively. Built with **Three.js** (WebGL) — no build step, no server required.

## Live Demo
Open `index.html` in any modern browser (internet required to load Three.js from CDN).

## Project Structure
```
chemistry-lab/
├── index.html          # Main entry point
├── css/
│   └── style.css       # All styles (dark theme, responsive)
├── js/
│   ├── molecules.js    # Molecule data (8 structures: atoms, bonds, properties)
│   ├── viewer.js       # Three.js scene, camera, controls, molecule loader
│   └── ui.js           # DOM controls: search, sidebar, buttons, keyboard shortcuts
└── README.md
```

## Features
- **Interactive 3D viewer** — rotate (left drag), pan (right drag), zoom (scroll)
- **8 molecules** — Water, Methane, Ethanol, Glucose, Benzene, CO₂, Ammonia, DNA Base Pair
- **Molecule library** with search and category tags
- **Render modes** — Ball & Stick, Wireframe
- **Controls** — rotation speed, background themes, camera reset (`R` key)
- **Info panel** — formula, bond angle, molar mass, state, polarity
- **Responsive** — collapsible sidebar on mobile

## Molecule Data Format (`js/molecules.js`)
Each molecule defines:
- `atoms` — element, position, color, radius
- `bonds` — pairs of atom indices connected by stick
- Properties — formula, bond angle, molar mass, state, polarity, description

## Development
No install needed. Edit files and refresh the browser.

### Future phases (see plan)
- Phase 1: Polish & UX (mobile menu, touch gestures)
- Phase 2: Content expansion (15+ more molecules)
- Phase 3: Interactive lab tools (bond measurement, compare mode, build-your-own)
- Phase 4: Educational layer (lessons, quizzes, worksheets)
- Phase 5: Export & sharing (OBJ/STL export, shareable URLs)
- Phase 6: Deployment (GitHub Pages, PWA)

## License
MIT
