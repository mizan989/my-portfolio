/* ==========================================================================
   Parallax + pointer-reactive micro-interactions
   ========================================================================== */
(function () {
  const heroGrid = document.querySelector('.hero-grid');
  const blobs = document.querySelectorAll('.hero-blob');
  const aboutPhoto = document.querySelector('.about-photo-wrap img');
  const signalPanel = document.querySelector('.signal-panel');
  const timeline = document.querySelector('.timeline');
  const hero = document.querySelector('.hero');
  const speedLayers = document.querySelectorAll('[data-speed]');

  let ticking = false;

  /* ---------- Scroll-driven parallax (hero grid / blobs / photo / timeline) ---------- */
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || window.pageYOffset;
      const vh = window.innerHeight;

      if (heroGrid && hero) {
        const heroRect = hero.getBoundingClientRect();
        if (heroRect.bottom > 0 && heroRect.top < vh) {
          heroGrid.style.transform = `translateY(${y * 0.22}px)`;
          blobs.forEach((b, i) => {
            const dir = i % 2 === 0 ? 1 : -1;
            b.style.transform = `translate(${dir * y * 0.08}px, ${y * 0.14}px)`;
          });
        }
      }

      if (aboutPhoto) {
        const rect = aboutPhoto.parentElement.getBoundingClientRect();
        const progress = (vh - rect.top) / (vh + rect.height);
        const offset = Math.max(-60, Math.min(60, (progress - 0.5) * 140));
        aboutPhoto.style.transform = `translateY(${offset}px) scale(1.12)`;
      }

      /* generic [data-speed] layer parallax — used by the parallax banner
         section (background grid / rule lines / big label move at
         different rates as the section scrolls through the viewport) */
      speedLayers.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return; // skip offscreen work
        const speed = parseFloat(el.getAttribute('data-speed')) || 0.2;
        const centerDelta = rect.top + rect.height / 2 - vh / 2;
        const move = -centerDelta * speed;
        if (el.classList.contains('pb-number')) {
          el.style.transform = `translate(calc(-50% + ${move}px), -50%)`;
        } else {
          el.style.transform = `translateY(${move}px)`;
        }
      });

      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        const total = rect.height;
        const visible = Math.min(
          total,
          Math.max(0, window.innerHeight * 0.72 - rect.top)
        );
        const scale = total > 0 ? Math.min(1, Math.max(0, visible / total)) : 0;
        timeline.style.setProperty('--tl-scale', scale);

        document.querySelectorAll('.t-item').forEach((item) => {
          const r = item.getBoundingClientRect();
          if (r.top < window.innerHeight * 0.78) item.classList.add('in');
        });
      }

      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* If Lenis is driving the scroll loop, also hook its scroll event for smoother sync */
  if (window.__lenis) {
    window.__lenis.on('scroll', onScroll);
  }

  /* ---------- Hero signal panel gentle tilt on pointer move ---------- */
  if (signalPanel && hero) {
    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      signalPanel.style.transform = `rotateY(${px * 6}deg) rotateX(${-py * 6}deg)`;
    });
    hero.addEventListener('pointerleave', () => {
      signalPanel.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  /* ---------- Project card tilt + spotlight ---------- */
  document.querySelectorAll('.proj-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      card.style.setProperty('--mx', px * 100 + '%');
      card.style.setProperty('--my', py * 100 + '%');
      card.style.transform = `perspective(900px) rotateY(${(px - 0.5) * 5}deg) rotateX(${(0.5 - py) * 5}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = 'perspective(900px) rotateY(0) rotateX(0) translateY(0)';
    });
  });

  /* ---------- Generic spotlight for skill cards ---------- */
  document.querySelectorAll('.spot-card').forEach((card) => {
    if (card.classList.contains('proj-card')) return; // handled above with tilt
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - rect.left) / rect.width) * 100 + '%');
      card.style.setProperty('--my', ((e.clientY - rect.top) / rect.height) * 100 + '%');
    });
  });

  /* ---------- Magnetic buttons ---------- */
  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.25}px, ${y * 0.4}px)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = 'translate(0,0)';
    });
  });
})();
