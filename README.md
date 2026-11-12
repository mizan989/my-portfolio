# Arsalan Kaleem — Portfolio Clone

An end-to-end, pixel-perfect Next.js reverse-engineering and clone of [https://arsalankaleem.me/](https://arsalankaleem.me/).

## 🚀 Tech Stack
- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **UI Library**: React 19 + TypeScript
- **Smooth Scrolling**: [Lenis](https://github.com/darkroomengineering/lenis) synchronized with GSAP Ticker
- **Animation & Physics**: [GSAP 3](https://gsap.com/) (ScrollTrigger, SplitText, quickTo 3D cursor & tilt physics)
- **Styling**: Responsive Custom Design System with CSS variables and theme transition tokens
- **Assets**: 100% locally self-hosted (Fonts and Images located directly in `public/`)

---

## 🛠 Features & Architecture

### 1. Reverse-Engineered Capabilities
- **Atmosphere & Visual Lighting**: Dynamic mouse spotlight (`#spot`), SVG noise grain, and glowing ambient atmospheric orbs.
- **Custom Magnetic Cursor**: Dual-layer ring and dot tracking mouse coordinates with responsive label hints (`data-cursor`).
- **Preloader with Count-up**: Glowing "AK" mark with animated progress bar and counter (000–100) and instant skip support.
- **Hero Stagger Reveal**: Staggered character reveal with SplitText blur filters, dynamic rotating role cycler, and quick CTA buttons.
- **Infinite Marquee**: Seamless double-buffered marquee ticker highlighting core technologies.
- **About & Dynamic Counters**: Word-by-word reveal on scroll, counter animation (`data-count`), dual light/dark portrait mode, and education/experience timeline.
- **3D Tilt Work Panels**: Interactive 3D phone mockups responding to cursor movement, dynamic glare reflections, and multi-image auto-advancing screenshot carousels with pause-on-hover.
- **More Projects & Publications**: Cards with hover perspective shifts and research metrics (village travel-time and flood recovery assessments).
- **Interactive Contact Form**: State-driven form handling with simulated sending states and confirmation card transition.
- **Kinetic Footer**: Expansive typographic layout where letter glyphs dynamically separate along the X-axis upon scrolling.
- **Interactive Easter Eggs**:
  - Press `G` to toggle the 12-column layout grid.
  - Click the logo 5 times to cycle through custom accent colors.
  - Click the availability dot to trigger interactive toast feedback.
  - Konami code (`↑ ↑ ↓ ↓ ← → ← → B A`) triggers celebratory bounce animation and toast.

### 2. Local Asset Directory
All dependencies and static media are self-contained in the workspace:
- `public/fonts/`: Self-hosted WOFF2 fonts (`Bricolage Grotesque`, `Inter`, and `JetBrains Mono`) with local `fonts.css`.
- `public/images/`: High-resolution dark/light portrait photos, CareerGPT mockups, Simul screenshots, and F1 Vision dashboards.

---

## 📦 Getting Started

### Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run start
```

