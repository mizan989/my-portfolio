/* ==========================================================================
   Contact form — submits to Formspree without a page reload
   ========================================================================== */
(function () {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const data = new FormData(form);
    status.style.display = 'block';
    status.style.color = 'var(--night-soft)';
    status.textContent = 'Sending...';

    fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    })
      .then((response) => {
        if (response.ok) {
          status.style.color = '#7dd6a3';
          status.textContent = "Message sent — I'll get back to you soon.";
          form.reset();
        } else {
          response.json().then((resData) => {
            status.style.color = '#e15a5a';
            status.textContent =
              resData && resData.errors
                ? resData.errors.map((err) => err.message).join(', ')
                : 'Something went wrong. Try emailing me directly instead.';
          });
        }
      })
      .catch(() => {
        status.style.color = '#e15a5a';
        status.textContent = 'Network error. Try emailing me directly instead.';
      });
  });
})();
