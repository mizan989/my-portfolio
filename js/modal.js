/* ==========================================================================
   PROJECT MODAL & HOVER POPUP (js/modal.js)
   Concise zero-scroll project data, Lenis scroll lock, and dynamic binding.
   ========================================================================== */

(function () {
  'use strict';

  const PROJECTS_DATA = {
    mola: {
      id: 'mola',
      index: '01 / Mola',
      title: 'Mola',
      subtitle: 'Evidence-Based Web Auditing & Telemetry Engine for Developers',
      difficulty: 'Advanced',
      diffClass: 'diff-advanced',
      category: 'Developer Tooling & Security',
      overview: 'Evidence-based web auditing and HTTP telemetry engine that inspects public URLs without arbitrary vanity scores, delivering concrete technical observations across security headers, TTFB latency, SEO, accessibility, and AI-ready issues.md exports.',
      features: [
        'SSRF-hardened network pipeline blocking private IP ranges, cloud metadata, and DNS rebinding',
        'Deep telemetry and multi-engine audit: Security headers, TTFB latency benchmarks, heading hierarchy, and a11y checks',
        'Deterministic finding model with before/after rescan diffing and one-click AI-ready issues.md exports'
      ],
      tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'SSRF Hardened', 'Node.js'],
      github: 'https://github.com/mizan989/Mola-Web_Auditor',
      demo: 'https://mola.antideploy.app',
      icon: '🛡️',
      screenshot: 'assets/img/mola.png'
    },

    tracesearch: {
      id: 'tracesearch',
      index: '02 / TraceSearch',
      title: 'TraceSearch',
      subtitle: 'Autonomous AI Web Research & Evidence-Tracing Engine',
      difficulty: 'Advanced',
      diffClass: 'diff-advanced',
      category: 'AI & Research',
      overview: 'Autonomous AI web research and evidence-tracing engine that searches the live web, cross-references sources with Google Gemini, detects conflicting narratives, and grounds every finding in an interactive, verifiable evidence trail.',
      features: [
        'Multi-query decomposition via SerpApi to retrieve multi-angle, balanced web sources',
        'Verifiable claim-to-source grounding linking key findings directly to primary URLs',
        'Interactive evidence trace map with uncertainty & narrative divergence detection'
      ],
      tags: ['Next.js 15', 'React 19', 'TypeScript', 'Google Gemini', 'SerpApi', 'Tailwind CSS'],
      github: 'https://github.com/mizan989/TraceSearch-AI_Researcher',
      demo: 'https://trace-search.vercel.app/',
      icon: '🔍',
      screenshot: 'assets/img/tracesearch.png'
    },

    loosenotion: {
      id: 'loosenotion',
      index: '03 / LooseNotion',
      title: 'LooseNotion',
      subtitle: 'Full-Stack Collaborative Workspace & Document Editor',
      difficulty: 'Advanced',
      diffClass: 'diff-advanced',
      category: 'Productivity',
      overview: 'Real-time collaborative workspace replicating Notion with nested page trees, markdown support, and instant slash commands.',
      features: [
        'Dynamic block editor with instant slash commands (/h1, /todo, /code)',
        'Infinite recursive page hierarchy with drag-and-drop tree navigation',
        'Row-Level Security (RLS) policies via Supabase Auth & PostgreSQL'
      ],
      tags: ['Next.js', 'React', 'Supabase', 'TypeScript', 'Tailwind', 'PostgreSQL'],
      github: 'https://github.com/mizan989/LooseNotion-Notion_Clone',
      demo: 'https://loosenotion.vercel.app/',
      icon: '📝',
      screenshot: 'assets/img/loosenotion.png'
    },

    cybersentinel: {
      id: 'cybersentinel',
      index: '04 / CyberSentinel',
      title: 'CyberSentinel',
      subtitle: 'Automated Network Vulnerability Scanner & CVE Reporter',
      difficulty: 'Intermediate',
      diffClass: 'diff-intermediate',
      category: 'Security Tooling',
      overview: 'Automated network security scanner executing Nmap discovery sweeps, live CVE correlation against NVD feeds, and executive PDF audits.',
      features: [
        'Automated subnet sweeps and targeted TCP/UDP port discovery via Nmap',
        'Live CVE vulnerability mapping against known NVD security feeds',
        'Automated executive PDF security reports with mitigation advisories'
      ],
      tags: ['Python', 'Flask', 'Nmap', 'Docker', 'CVE Mapping', 'ReportLab'],
      github: 'https://github.com/mizan989/CyberSentinel-Vulnerability_Scanner',
      demo: 'https://cybersentinel-mizan.onrender.com/',
      icon: '🛡️',
      screenshot: 'assets/img/cybersentinel.png'
    },

    novault: {
      id: 'novault',
      index: '05 / NoVAult',
      title: 'NoVAult',
      subtitle: 'Zero-Knowledge Client-Side Encrypted Password Manager',
      difficulty: 'Intermediate',
      diffClass: 'diff-intermediate',
      category: 'Cryptography',
      overview: 'Zero-knowledge client-side encrypted password manager using Argon2id key derivation and AES-256-GCM authenticated encryption.',
      features: [
        'Zero-knowledge encryption: Keys derive client-side and never leave device',
        'Military-grade AES-256-GCM authenticated vault item encryption',
        'Built-in breach detection, password strength analyzer, and auto-lock'
      ],
      tags: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'AES-256', 'Argon2id'],
      github: 'https://github.com/mizan989/NoVAult-Password_Manager',
      demo: 'https://novault.vercel.app/',
      icon: '🔐',
      screenshot: 'assets/img/novault.png'
    },

    skylio: {
      id: 'skylio',
      index: '06 / Skylio',
      title: 'Skylio',
      subtitle: 'Real-Time Meteorological Telemetry & Horizon Theming',
      difficulty: 'Beginner',
      diffClass: 'diff-beginner',
      category: 'Weather Utility',
      overview: 'Type-forward meteorological telemetry tool featuring dynamic solar horizon lighting, 7-day outlooks, and zero API friction.',
      features: [
        'Real-time atmospheric telemetry and 7-day precipitation matrix',
        'Dynamic solar horizon theming shifting by local sunrise & sunset',
        'Zero API key friction powered by the open-source Open-Meteo API'
      ],
      tags: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Open-Meteo API'],
      github: 'https://github.com/mizan989/Skylio-Weather_App',
      demo: 'https://skylio.vercel.app/',
      icon: '🌤️',
      screenshot: 'assets/img/skylio.png'
    }
  };

  function initModal() {
    const overlay = document.getElementById('project-modal-overlay');
    if (!overlay) return;

    const closeBtn = document.getElementById('pm-close-btn');
    const indexEl = document.getElementById('pm-index');
    const diffEl = document.getElementById('pm-diff');
    const titleEl = document.getElementById('pm-title');
    const urlEl = document.getElementById('pm-screenshot-url');
    const imgEl = document.getElementById('pm-active-img');
    const fallbackEl = document.getElementById('pm-active-fallback');
    const fallbackIconEl = document.getElementById('pm-fallback-icon');
    const fallbackTitleEl = document.getElementById('pm-fallback-title');
    const fallbackNoteEl = document.getElementById('pm-fallback-note');
    const descEl = document.getElementById('pm-desc');
    const featuresEl = document.getElementById('pm-features');
    const techTagsEl = document.getElementById('pm-tech-tags');
    const demoBtn = document.getElementById('pm-demo-btn');
    const githubBtn = document.getElementById('pm-github-btn');

    function openModal(projectId) {
      const project = PROJECTS_DATA[projectId];
      if (!project) return;

      // Populate text content
      if (indexEl) indexEl.textContent = project.index;
      if (diffEl) {
        diffEl.textContent = project.difficulty;
        diffEl.className = `pm-diff ${project.diffClass}`;
      }
      if (titleEl) titleEl.textContent = project.title;
      if (urlEl) urlEl.textContent = project.demo.replace(/^https?:\/\//, '');
      if (descEl) descEl.textContent = project.overview;

      // Populate Features (3 compact bullets)
      if (featuresEl) {
        featuresEl.innerHTML = project.features.map(f => `
          <div class="pm-feature-item">
            <span class="pm-feature-dot">&bull;</span>
            <span>${f}</span>
          </div>
        `).join('');
      }

      // Populate Tech Tags
      if (techTagsEl) {
        techTagsEl.innerHTML = project.tags.map(t => `<span class="tag">${t}</span>`).join('');
      }

      // Populate Links
      if (demoBtn) demoBtn.href = project.demo;
      if (githubBtn) githubBtn.href = project.github;

      // Populate Screenshot Image & Fallback
      const candidatePaths = [
        `assets/img/${project.id}.png`,
        `assets/img/${project.id}.jpg`,
        `assets/img/${project.id}.jpeg`,
        `assets/img/${project.id}.webp`,
        `assets/${project.id}.png`,
        `assets/${project.id}.jpg`,
        `assets/img/${project.title}.png`
      ];

      let candidateIndex = 0;

      if (fallbackIconEl) fallbackIconEl.textContent = project.icon;
      if (fallbackTitleEl) fallbackTitleEl.textContent = project.title + ' Preview';
      if (fallbackNoteEl) fallbackNoteEl.innerHTML = `Place screenshot at <strong>assets/img/${project.id}.png</strong> to display preview.`;

      if (imgEl) {
        imgEl.style.display = 'block';
        if (fallbackEl) fallbackEl.style.display = 'none';

        imgEl.onerror = function () {
          candidateIndex++;
          if (candidateIndex < candidatePaths.length) {
            imgEl.src = candidatePaths[candidateIndex];
          } else {
            imgEl.style.display = 'none';
            if (fallbackEl) fallbackEl.style.display = 'flex';
          }
        };

        imgEl.onload = function () {
          imgEl.style.display = 'block';
          if (fallbackEl) fallbackEl.style.display = 'none';
        };

        // Trigger load
        imgEl.src = candidatePaths[0];
      }

      // Freeze Lenis smooth scrolling without modifying document scroll position
      if (window.__lenis && typeof window.__lenis.stop === 'function') {
        window.__lenis.stop();
      }
      if (window.lenis && typeof window.lenis.stop === 'function') {
        window.lenis.stop();
      }

      // Show overlay
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');

      // Resume Lenis smooth scrolling
      if (window.__lenis && typeof window.__lenis.start === 'function') {
        window.__lenis.start();
      }
      if (window.lenis && typeof window.lenis.start === 'function') {
        window.lenis.start();
      }
    }

    // Attach click triggers to all project cards
    const cards = document.querySelectorAll('.proj-card');
    cards.forEach((card, idx) => {
      let projId = card.getAttribute('data-project');
      if (!projId) {
        if (idx === 0) projId = 'mola';
        else if (idx === 1) projId = 'tracesearch';
        else if (idx === 2) projId = 'loosenotion';
        else if (idx === 3) projId = 'cybersentinel';
        else if (idx === 4) projId = 'novault';
        else if (idx === 5) projId = 'skylio';
        card.setAttribute('data-project', projId);
      }

      const bottomRow = card.querySelector('.proj-bottom-row');
      if (bottomRow && !bottomRow.querySelector('.proj-click-cue')) {
        const cue = document.createElement('span');
        cue.className = 'proj-click-cue';
        cue.innerHTML = '<span>explore</span> <span>&rarr;</span>';
        bottomRow.appendChild(cue);
      }

      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        e.preventDefault();
        openModal(projId);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });

    // Prevent background wheel propagation
    overlay.addEventListener('wheel', (e) => {
      const scrollable = e.target.closest('.pm-body');
      if (scrollable && scrollable.scrollHeight > scrollable.clientHeight) {
        const isAtTop = scrollable.scrollTop === 0 && e.deltaY < 0;
        const isAtBottom = scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight && e.deltaY > 0;
        if (isAtTop || isAtBottom) {
          e.preventDefault();
        }
      } else {
        e.preventDefault();
      }
    }, { passive: false });

    // Prevent background touch scrolling on mobile
    overlay.addEventListener('touchmove', (e) => {
      if (!e.target.closest('.pm-body')) {
        e.preventDefault();
      }
    }, { passive: false });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) {
        closeModal();
      }
    });

    window.openProjectModal = openModal;
    window.closeProjectModal = closeModal;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initModal);
  } else {
    initModal();
  }
})();
