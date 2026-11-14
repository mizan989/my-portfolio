<div align="center">

# Md Mizan — Portfolio

### Personal developer & cybersecurity engineering portfolio. Built with Next.js 15, React 19, TypeScript, GSAP 3 kinetic physics, Lenis inertial scrolling, and 100% self-hosted typography and media.

<br/>

<a href="#-quick-start"><img src="https://img.shields.io/badge/Docs-Quickstart-0284C7?style=for-the-badge&logo=gitbook&logoColor=white" alt="Docs"></a>
<a href="https://github.com/mizan989/my-portfolio"><img src="https://img.shields.io/badge/Portfolio-Next.js%2015-0284C7?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Portfolio"></a>
<a href="https://github.com/mizan989/my-portfolio"><img src="https://img.shields.io/badge/GitHub-Repository-0EA5E9?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository"></a>

<a href="https://github.com/mizan989/my-portfolio/stargazers"><img src="https://img.shields.io/github/stars/mizan989/my-portfolio?style=flat-square" alt="GitHub Stars"></a>
<a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-15.1-black?style=flat-square&logo=nextdotjs" alt="Next.js"></a>
<a href="https://react.dev"><img src="https://img.shields.io/badge/React-19.0-blue?style=flat-square&logo=react" alt="React"></a>
<a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square&logo=typescript" alt="TypeScript"></a>
<a href="https://gsap.com"><img src="https://img.shields.io/badge/Motion-GSAP%203-88CE02?style=flat-square&logo=greensock" alt="GSAP 3"></a>
<a href="https://github.com/darkroomengineering/lenis"><img src="https://img.shields.io/badge/Scroll-Lenis-black?style=flat-square" alt="Lenis"></a>

</div>

> [!TIP]
> **Interactive Kinetic Portfolio!** Experience GSAP ScrollTrigger choreography, custom SplitText character reveals, 3D tilt iPhone mockups with glare physics, fluid cursor tracking, and light/dark theme transitions — [Get started locally in under 60 seconds](#-quick-start).

---

## Portfolio Overview

This is the personal portfolio of **Md Mizan**, a Full-Stack Developer & Cybersecurity student based in Kolkata, India. Engineered as a high-craft, motion-driven web experience, the site showcases full-stack web applications, zero-knowledge security tools, Linux/cryptography engineering, and technical background with typographic precision.

Built on **Next.js 15 (App Router)** and **React 19** with **TypeScript**, the application pairs **GSAP 3** (`ScrollTrigger`, custom `SplitText`, `quickTo` physics) with **Lenis** smooth inertial scrolling. All fonts (`Neue Haas Display` and local WOFF2 webfont subsets), project screenshots, dual light/dark portraits, and the downloadable resume PDF are self-hosted directly in `public/`, eliminating external CDN dependencies and guaranteeing fast, predictable rendering.

**Key Capabilities:**

- **Atmosphere & Lighting Engine** — Dynamic mouse spotlight (`#spot`), subtle SVG noise grain, and ambient atmospheric orbs (`Atmosphere.tsx`)
- **Fluid Magnetic Cursor** — Dual-layer ring and dot cursor tracking pointer coordinates with context-aware `data-cursor` hints (`FluidCursor.tsx`)
- **Preloader with Count-Up** — Animated progress bar and `000–100` counter with instant skip support (`Loader.tsx`)
- **Hero Stagger & Role Cycler** — SplitText blur-to-sharp character reveals, rotating role cycler, and direct resume/contact CTAs (`Hero.tsx`)
- **3D Tilt Work Showcase** — Interactive 3D iPhone mockups with pointer-driven tilt, glare reflections, and auto-advancing multi-image screenshot carousels with pause-on-hover (`Work.tsx`, `iphone.tsx`)
- **Zero-Remote Static Asset Policy** — 100% locally self-hosted WOFF2 fonts (`public/fonts/`), WebP/JPG media (`public/images/`), and `public/resume.pdf`
- **Animated Theme Toggler** — Light/dark theme switching persisted in `localStorage` (`ak-theme`) with pre-hydration flash prevention (`layout.tsx`, `animated-theme-toggler.tsx`)
- **Interactive Easter Eggs** — Press `G` to toggle the 12-column layout grid, or enter the Konami code for celebratory feedback (`EasterEggs.tsx`)

<br>

<div align="center">
  <pre>
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                  MD MIZAN                                       │
│     App Router (Next.js 15) ➔ PortfolioClient ➔ Lenis + GSAP Kinetic Engine    │
├───────────────────────────────┬─────────────────────────────────────────────────┤
│  🎨 Design & Asset Layer      │  ⚡ Motion & Physics Pipeline                   │
│   • Self-hosted WOFF2 fonts   │    • Lenis inertial scroll synced to GSAP       │
│   • CSS custom properties     │    • SplitText character & word reveals         │
│   • Light / Dark theme tokens │    • quickTo 3D tilt & magnetic cursor          │
├───────────────────────────────┼─────────────────────────────────────────────────┤
│  🛡️ Featured Engineering      │  🧩 Interactive Utilities                       │
│   • CyberSentinel             │    • 12-column grid overlay (G key)             │
│   • NoVAult Password Manager  │    • Konami code & toast notifications          │
│   • LooseNotion               │    • Custom scroll progress indicator           │
└───────────────────────────────┴─────────────────────────────────────────────────┘
  </pre>
</div>

---

## Architecture & Interaction Flow

```mermaid
sequenceDiagram
    autonumber
    actor Visitor as Visitor / Recruiter
    participant Layout as RootLayout (Theme Script)
    participant Client as PortfolioClient
    participant Motion as Lenis + GSAP ScrollTrigger
    participant UI as Sections (Work / About / Contact)

    Visitor->>Layout: Request /
    Layout->>Layout: Read localStorage("ak-theme") & set class before paint
    Layout-->>Visitor: Hydrate PortfolioClient + Loader
    Client->>Motion: Initialize Lenis & bind to gsap.ticker
    Motion->>UI: Trigger SplitText hero & scroll-linked reveals
    Visitor->>UI: Hover 3D iPhone Mockups / Toggle Theme / Press 'G'
    UI-->>Visitor: Render 3D tilt glare, theme transition, or 12-col grid
```

---

## Use Cases

- **Engineering & Security Showcase** — Present full-stack and cybersecurity projects with interactive mobile/desktop previews and direct GitHub links
- **Recruiter & Hiring Review** — Quick access to skills, timeline, engineering journey, and direct PDF resume download (`/resume.pdf`)
- **Motion & UI Engineering Reference** — Clean Next.js 15 + TypeScript + GSAP 3 + Lenis integration with custom `SplitText` and 3D tilt physics

---

## 🚀 Quick Start

**Prerequisites:**
- Node.js 18.x or higher
- npm (or compatible Node package manager)

### Installation & First Run

```bash
# 1. Clone the repository
git clone https://github.com/mizan989/my-portfolio.git
cd my-portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser to explore the portfolio locally.

> [!NOTE]
> **Zero External Keys Required!** All fonts, project screenshots, portraits, and the resume PDF are bundled locally in `public/`. No API keys or external database setup are needed to run the site.

---

## Ways to Run

- **Local Development Server** — Fast refresh and local development via `npm run dev` ([Quick Start](#-quick-start))
- **Production Build & Server** — Compile optimized Next.js output (`npm run build`) and start the production server (`npm run start`)

---

## 🧩 Portfolio Sections & Components

### 1. Hero, Marquee & About (`Hero.tsx`, `Marquee.tsx`, `About.tsx`)
- **Hero Stagger Reveal** — Character-level SplitText animation, rotating role title, and quick action links.
- **Infinite Marquee** — Double-buffered continuous ticker highlighting core technologies.
- **About & Counters** — Scroll-triggered word reveals, animated numeric counters, dual light/dark portrait photos (`mizan-portrait-light.webp` / `mizan-portrait-dark.webp`), and background timeline.

### 2. Featured Work (`Work.tsx`)
- **3D Tilt Phone Mockups** — Interactive `iphone.tsx` frames with pointer-tracked 3D rotation, glare reflection, and multi-image screenshot carousels for:
  - **CyberSentinel** (`CyberSentinel1.webp` – `CyberSentinel6.webp`)
  - **NoVAult** (`NoVAult1.webp` – `NoVAult6.webp`)
  - **LooseNotion** (`LooseNotion1.webp` – `LooseNotion6.webp`)

### 3. More Projects, Journey & Skills (`MoreProjects.tsx`, `Publications.tsx`, `Services.tsx`)
- **More Projects** — Highlight cards linking to additional repositories including **TraceSearch AI** and **Skylio**.
- **Journey & Education** — Timeline from Linux systems (Kali, Ubuntu, Arch) and Bash scripting to full-stack TypeScript/Next.js and applied cryptography, with direct GitHub and `/resume.pdf` links.
- **Skills Matrix** — Categorized stack covering Frontend & Interactive Web, Backend & Databases, and Security & Cryptography.

### 4. Contact & Kinetic Footer (`Contact.tsx`, `Footer.tsx`)
- **Interactive Contact Form** — State-driven form UI with sending/confirmation transitions.
- **Kinetic Footer** — Scroll-reactive typographic footer where letter glyphs separate along the X-axis on scroll.

---

## ✨ Design & Architecture Principles

### Zero-Remote Static Asset Policy
- **Self-Hosted Fonts:** All WOFF2 font files (including `NeueHaasDisplay` weights and `fonts.css`) live in `public/fonts/`.
- **Self-Hosted Media:** All project screenshots and portraits are served locally from `public/images/`, with `images: { unoptimized: true }` configured in `next.config.mjs`.

### Modern Frontend Tech Stack

| Layer | Technologies |
|---|---|
| **Framework** | Next.js 15.1 (App Router), React 19, TypeScript 5.7 |
| **Animation & Kinetics** | GSAP 3.12 (`ScrollTrigger`, custom `SplitText`, `quickTo`), Lenis 1.1 |
| **Styling & Design System** | Custom CSS Design System (`app/globals.css`) with CSS variables & light/dark tokens |
| **Typography** | Self-hosted `Neue Haas Display` & local WOFF2 webfonts (`public/fonts/`) |
| **Persistence** | Browser `localStorage` (`ak-theme`) |

---

## ⚙️ Configuration & Interactive Shortcuts

### LocalStorage Keys

| Key | Description | Default Fallback |
|---|---|---|
| `ak-theme` | Persisted light/dark theme preference | System `prefers-color-scheme` |

### Keyboard & UI Easter Eggs (`EasterEggs.tsx`)
- Press **`G`** (outside text inputs) to toggle the 12-column design layout grid.
- Enter the **Konami Code** (`↑ ↑ ↓ ↓ ← → ← → B A`) to trigger celebratory bounce animations and toast feedback.

---

## Architecture & Code Structure

```text
my-portfolio/
├── app/
│   ├── globals.css                    # Design tokens, theme variables & component styles
│   ├── layout.tsx                     # Root layout, SEO metadata & pre-paint theme script
│   └── page.tsx                       # Home route rendering PortfolioClient
├── components/
│   ├── ui/
│   │   ├── animated-theme-toggler.tsx # Light/dark theme toggle control
│   │   └── iphone.tsx                 # 3D tilt iPhone mockup frame
│   ├── About.tsx                      # Bio, dual portraits & animated counters
│   ├── Atmosphere.tsx                 # Mouse spotlight, grain & ambient orbs
│   ├── Contact.tsx                    # Interactive contact form
│   ├── EasterEggs.tsx                 # 12-col grid ('G') & Konami code handler
│   ├── FluidCursor.tsx                # Custom magnetic ring/dot cursor
│   ├── Footer.tsx                     # Kinetic scroll-reactive footer
│   ├── Hero.tsx                       # SplitText hero & role cycler
│   ├── Loader.tsx                     # Preloader progress bar & counter
│   ├── Marquee.tsx                    # Infinite technology ticker
│   ├── MoreProjects.tsx               # Secondary project cards (TraceSearch AI, Skylio)
│   ├── Nav.tsx                        # Navigation bar & theme switcher
│   ├── PortfolioClient.tsx            # Lenis + GSAP orchestration & section layout
│   ├── Publications.tsx               # Security & engineering journey + resume CTA
│   ├── Scrollbar.tsx                  # Custom scroll progress indicator
│   ├── Services.tsx                   # Categorized skills & stack matrix
│   └── Work.tsx                       # Featured 3D work panels & carousels
├── lib/
│   ├── SplitText.d.ts                 # TypeScript declarations for SplitText
│   └── SplitText.ts                   # Custom text-splitting animation utility
├── public/
│   ├── fonts/                         # Self-hosted WOFF2 fonts & fonts.css
│   ├── images/                        # Project screenshots & light/dark portraits
│   └── resume.pdf                     # Downloadable resume PDF
├── next.config.mjs                    # Next.js configuration (unoptimized images)
├── package.json                       # Dependencies & npm scripts
└── tsconfig.json                      # TypeScript configuration
```

---

## ☁️ Cloud Deployment

Deploy to Vercel or any Node.js hosting platform:

### Vercel
```bash
npm i -g vercel
vercel
```

### Production Build
```bash
npm run build
npm run start
```

---

## Verification & Quality Bar

```bash
# Generate production build and verify TypeScript types
npm run build

# Run Next.js ESLint checks
npm run lint
```

---

## Contributing

Contributions, bug fixes, and UI refinements are welcome:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/improvement`)
3. Commit your changes (`git commit -m 'Add improvement'`)
4. Push to the branch (`git push origin feature/improvement`)
5. Open a [Pull Request](https://github.com/mizan989/my-portfolio/pulls)

---

## Support the Project

**Like this portfolio?** Give it a ⭐ on [GitHub](https://github.com/mizan989/my-portfolio)!

---

## Acknowledgements

Built with the following open-source tools and libraries:

- [Next.js](https://nextjs.org/) & [React](https://react.dev/) — App Router framework and UI runtime
- [GSAP](https://gsap.com/) — ScrollTrigger and high-precision motion choreography
- [Lenis](https://lenis.darkroom.engineering/) — Smooth inertial scrolling
- [TypeScript](https://www.typescriptlang.org/) — Type-safe application code

<div align="center">

> [!NOTE]
> **Portfolio Notice:** All project previews, metrics, and links represent personal engineering and cybersecurity work by Md Mizan.

</div>
