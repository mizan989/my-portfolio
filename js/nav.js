/* ==========================================================================
   Nav — scrolled background, mobile menu toggle, scrollspy
   ========================================================================== */
(function () {
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('main section[id]');

  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('scrolled', (window.scrollY || 0) > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.classList.toggle('is-open');
    });
    navAnchors.forEach((a) =>
      a.addEventListener('click', () => links.classList.remove('open'))
    );
  }

  if (sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navAnchors.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    sections.forEach((s) => spy.observe(s));
  }
})();
