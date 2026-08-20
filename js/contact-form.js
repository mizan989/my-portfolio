/* ==========================================================================
   Contact form & copy interaction — clean, minimal, responsive
   ========================================================================== */
(function () {
  /* ---------- 1. One-click Copy Email ---------- */
  const copyBtn = document.getElementById('copy-email-btn');
  const emailToCopy = 'mizanmuhammad20@gmail.com';
  if (copyBtn) {
    const copyText = copyBtn.querySelector('.copy-text');
    let copyTimeout;

    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(emailToCopy);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = emailToCopy;
          textarea.style.position = 'fixed';
          textarea.style.left = '-9999px';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }

        copyBtn.classList.add('copied');
        if (copyText) copyText.textContent = 'copied';

        clearTimeout(copyTimeout);
        copyTimeout = setTimeout(() => {
          copyBtn.classList.remove('copied');
          if (copyText) copyText.textContent = 'copy';
        }, 2000);
      } catch (err) {
        console.error('Failed to copy email:', err);
      }
    });
  }

  /* ---------- 2. Form Submission via Formspree ---------- */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (!form || !status) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const btnSpan = submitBtn ? submitBtn.querySelector('span') : null;
    const originalText = btnSpan ? btnSpan.innerHTML : 'Send Message &rarr;';

    if (btnSpan) btnSpan.textContent = 'Sending...';
    if (submitBtn) submitBtn.disabled = true;

    status.style.display = 'none';

    const data = new FormData(form);

    fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    })
      .then((response) => {
        if (btnSpan) btnSpan.innerHTML = originalText;
        if (submitBtn) submitBtn.disabled = false;

        if (response.ok) {
          status.style.display = 'block';
          status.style.color = '#7dd6a3';
          status.textContent = "Message sent — I'll get back to you soon.";
          form.reset();
        } else {
          response.json().then((resData) => {
            status.style.display = 'block';
            status.style.color = '#e15a5a';
            status.textContent =
              resData && resData.errors
                ? resData.errors.map((err) => err.message).join(', ')
                : 'Something went wrong. Please email directly.';
          });
        }
      })
      .catch(() => {
        if (btnSpan) btnSpan.innerHTML = originalText;
        if (submitBtn) submitBtn.disabled = false;

        status.style.display = 'block';
        status.style.color = '#e15a5a';
        status.textContent = 'Network error. Please email directly.';
      });
  });
})();


