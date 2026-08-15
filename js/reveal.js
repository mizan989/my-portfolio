/* ==========================================================================
   Scroll reveal — adds .in to elements as they enter the viewport
   ========================================================================== */
(function () {
  const targets = document.querySelectorAll('.reveal, .reveal-stagger, .blur-in');
  if (!targets.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
  );

  targets.forEach((el) => io.observe(el));
})();
