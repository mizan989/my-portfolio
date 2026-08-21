# Md Mizan — Portfolio

Personal portfolio showcasing cybersecurity projects, technical skills, background journey, resume, and contact details — built with minimalist visual aesthetics, smooth scrolling, and parallax touches using clean HTML/CSS/JS across a multi-file architecture (no build step needed).

## ✨ What does it have?

- **Visual direction** — sleek "paper + signal blue" design system with inverted dark bookend sections. Typography is set in Sora (display), DM Sans (body), and IBM Plex Mono (code/labels).
- **Multi-file structure** — HTML, CSS, and JS are split into focused, modular files instead of one monolithic file.
- **Parallax & Micro-interactions** — the hero's dot-grid and accent blobs drift on scroll, the About photo shifts dynamically, the signal panel responds to pointer movement, and project cards feature interactive spotlight states.
- **Command Palette & Easter Eggs** — accessible command palette (`Ctrl/Cmd + K`) with built-in commands (`help`, `about`, `skills`, `projects`, `resume`, `contact`, `privacy`, `whoami`, `ls`, `clear`) and a secret Konami code interaction.
- **Dedicated Privacy Policy** — comprehensive privacy policy page covering contact form data handling, zero-tracker policy, and GDPR/CCPA user rights.

## 📁 Project structure

```
.
├── index.html
├── privacy.html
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
│   ├── privacy.css           # privacy policy layout & components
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

## ⚙️ Customization

- **Colors / theme** — edit the custom properties in `css/variables.css`.
- **Typed phrases** — edit the `phrases` array in `js/typewriter.js`.
- **Command palette commands** — edit the `commands` object in `js/easter-eggs.js`.
- **Projects / skills / timeline** — edit the corresponding section markup directly in `index.html`.
- **Contact form** — wired to Formspree (`https://formspree.io/f/mqerdqpk`). Swap the `action` attribute on `#contact-form` in `index.html` to point it at your own form endpoint.

## 🛠 Tech

HTML5 · CSS3 (custom properties, Grid, Flexbox) · vanilla JavaScript (ES6) · [Lenis](https://lenis.dev) for smooth scroll · Google Fonts (Sora, DM Sans, IBM Plex Mono) · [Formspree](https://formspree.io) for the contact form.

## 📬 Contact & Socials

- GitHub: [github.com/mizan989](https://github.com/mizan989)
- Instagram: [instagram.com/mizanmohammadd](https://www.instagram.com/mizanmohammadd)
- LinkedIn: [linkedin.com/in/mizann989](https://www.linkedin.com/in/mizann989/)
- X: [x.com/mizanmohammadd](https://x.com/mizanmohammadd)
- Email: mizanmuhammad20@gmail.com