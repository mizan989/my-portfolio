/* ==========================================================================
   Main — tiny glue tasks that don't warrant their own module
   ========================================================================== */
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
