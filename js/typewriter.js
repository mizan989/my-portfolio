/* ==========================================================================
   Typewriter effect — cycles through roles in the hero
   ========================================================================== */
(function () {
  const el = document.getElementById('typed-role');
  if (!el) return;

  const phrases = ['Linux Enthusiast', 'Vibe Coder', 'Penetration Tester'];
  let pIndex = 0;
  let cIndex = 0;
  let deleting = false;

  function tick() {
    const current = phrases[pIndex];

    if (!deleting) {
      cIndex++;
      el.textContent = current.slice(0, cIndex);
      if (cIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1500);
        return;
      }
    } else {
      cIndex--;
      el.textContent = current.slice(0, cIndex);
      if (cIndex === 0) {
        deleting = false;
        pIndex = (pIndex + 1) % phrases.length;
      }
    }
    setTimeout(tick, deleting ? 32 : 68);
  }

  tick();

  /* Fill the signal-panel progress bar once it's in view */
  const bar = document.querySelector('.signal-bar i');
  if (bar) {
    requestAnimationFrame(() => {
      bar.style.transform = 'scaleX(0.82)';
    });
  }
})();
