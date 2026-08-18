# Md Mizan — Portfolio (v2)

A redesign of the original terminal-themed portfolio: same content (about,
skills, projects, journey, resume, contact), a new minimalist visual
identity, smooth scrolling, and a few parallax touches — built with plain
HTML/CSS/JS across a proper multi-file structure (no build step needed).

## ✨ What changed from the original

- **New visual direction** — light "paper + signal blue" theme instead of
  the dark green hacker-terminal look. Type is set in Space Grotesk (display),
  Inter (body), and IBM Plex Mono (data/labels).
- **Multi-file structure** — HTML, CSS, and JS are split into focused files
  instead of one giant `index.html`.
- **Lenis** smooth scrolling (loaded from CDN, `js/lenis-init.js`).
- **Animate UI / Inspira UI–style interactions**, hand-built in vanilla
  CSS/JS since the project has no bundler: spotlight cards, magnetic
  buttons, 3D project-card tilt, scroll-reveal, a blueprint-grid parallax
  hero, a marquee skills ticker, and an animated "signal panel" in the
  hero.
- **Parallax** — the hero's dot-grid and accent blobs drift on scroll, the
  About photo shifts as you scroll past it, the hero signal panel tilts
  with the pointer, and project cards tilt in 3D on hover.
- The dark hacker-terminal easter egg is now a light **command palette**
  (`Ctrl/Cmd + K`) with the same commands (`help`, `about`, `skills`,
  `projects`, `resume`, `contact`, `whoami`, `ls`, `clear`). The Konami
  code easter egg is still there too.

All real content — bio, skills, timeline, the projects (LooseNotion,
CyberSentinel, NoVAult, CalcVerse, NeoWeather), resume file, and contact
details — comes straight from the original repo.

## 📁 Project structure

```
.
├── index.html
├── resume.pdf
├── assets/
│   └── img/
│       └── favicon.png
├── css/
│   ├── variables.css      # design tokens (color, type, spacing, motion)
│   ├── base.css            # reset + base element styles + section rhythm
│   ├── components.css      # nav, buttons, tags, form fields, spotlight cards
│   ├── hero.css             # hero layout, blueprint grid, signal panel
│   ├── marquee.css          # scrolling skills ticker
│   ├── about.css             # about + skills sections
│   ├── timeline.css          # journey timeline
│   ├── projects.css          # project cards
│   ├── dark-sections.css     # resume / contact / footer (dark bookend)
│   ├── overlays.css          # command palette + konami flash
│   └── animations.css        # scroll-reveal keyframes/states
└── js/
    ├── lenis-init.js     # sets up Lenis + its rAF loop
    ├── typewriter.js     # hero role typing effect
    ├── reveal.js          # IntersectionObserver scroll reveal
    ├── parallax.js        # scroll + pointer parallax, tilt, magnetic buttons
    ├── nav.js              # nav scroll state, mobile menu, scrollspy
    ├── contact-form.js     # Formspree submit handler
    ├── easter-eggs.js       # Ctrl+K command palette + konami code
    └── main.js               # small glue (footer year, etc.)
```

## 🚀 Running locally

No build tools required — it's static HTML/CSS/JS.

**Option 1 — just open it**
Double-click `index.html`, or drag it into a browser tab.

**Option 2 — serve it** (recommended, avoids any `file://` quirks)
```bash
python -m http.server 5500
# then visit http://localhost:5500
```
or with Node:
```bash
npx serve .
```

## ⚙️ Customization

- **Colors / theme** — edit the custom properties in `css/variables.css`.
- **Typed phrases** — edit the `phrases` array in `js/typewriter.js`.
- **Command palette commands** — edit the `commands` object in
  `js/easter-eggs.js`.
- **Projects / skills / timeline** — edit the corresponding section markup
  directly in `index.html`.
- **Contact form** — currently wired to the same Formspree endpoint as the
  original (`https://formspree.io/f/mqerdqpk`). Swap the `action` attribute
  on `#contact-form` in `index.html` to point it at your own form.

## 🛠 Tech

HTML5 · CSS3 (custom properties, Grid, Flexbox) · vanilla JavaScript (ES6) ·
[Lenis](https://lenis.dev) for smooth scroll · Google Fonts (Space Grotesk,
Inter, IBM Plex Mono) · [Formspree](https://formspree.io) for the contact
form.

## 📬 Contact

- GitHub: [github.com/mizan989](https://github.com/mizan989)
- LinkedIn: [linkedin.com/in/mizann989](https://www.linkedin.com/in/mizann989)
- Email: mizanmuhammad20@gmail.com
