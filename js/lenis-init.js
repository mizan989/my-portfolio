/* ==========================================================================
   Lenis smooth scroll setup
   Loaded from CDN in index.html (window.Lenis). Falls back silently
   to native scrolling if the library failed to load (e.g. offline).
   ========================================================================== */
(function () {
  if (typeof window.Lenis !== 'function') {
    console.warn('Lenis not available — falling back to native scroll.');
    window.__lenis = null;
    return;
  }

  const lenis = new window.Lenis({
    duration: 1.1,
    easing: (t) => 1 - Math.pow(1 - t, 4),
    smoothWheel: true,
    anchors: true,
  });

  window.__lenis = lenis;

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
})();
