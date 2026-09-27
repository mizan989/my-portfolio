/* ==========================================================================
   Main — tiny glue tasks that don't warrant their own module
   ========================================================================== */
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Print Resume PDF directly without printing the website
  const printBtn = document.getElementById('print-resume-btn');
  if (printBtn) {
    let printIframe = null;
    let isPrinting = false;

    printBtn.addEventListener('click', function (e) {
      e.preventDefault();
      if (isPrinting) return;
      isPrinting = true;

      const pdfUrl = printBtn.getAttribute('href') || './resume.pdf';
      const label = printBtn.querySelector('span');
      const originalText = label ? label.innerHTML : printBtn.innerHTML;
      if (label) label.textContent = 'Preparing...';

      const resetBtn = () => {
        isPrinting = false;
        if (label) label.innerHTML = originalText;
      };

      // Safety timeout to reset button state
      setTimeout(resetBtn, 4000);

      const doPrint = (srcUrl) => {
        try {
          if (!printIframe) {
            printIframe = document.createElement('iframe');
            printIframe.style.position = 'fixed';
            printIframe.style.right = '0';
            printIframe.style.bottom = '0';
            printIframe.style.width = '0';
            printIframe.style.height = '0';
            printIframe.style.border = '0';
            printIframe.style.opacity = '0';
            printIframe.setAttribute('aria-hidden', 'true');
            document.body.appendChild(printIframe);
          }

          printIframe.onload = function () {
            setTimeout(function () {
              try {
                printIframe.contentWindow.focus();
                printIframe.contentWindow.print();
              } catch (err) {
                console.warn('Direct PDF iframe printing blocked, opening PDF:', err);
                window.open(pdfUrl, '_blank');
              } finally {
                resetBtn();
              }
            }, 250);
          };

          printIframe.src = srcUrl;
        } catch (err) {
          console.warn('Failed to initialize print frame:', err);
          window.open(pdfUrl, '_blank');
          resetBtn();
        }
      };

      if (window.fetch && window.location.protocol.startsWith('http')) {
        fetch(pdfUrl)
          .then(res => {
            if (!res.ok) throw new Error('Network error');
            return res.blob();
          })
          .then(blob => {
            const blobUrl = URL.createObjectURL(blob);
            doPrint(blobUrl);
          })
          .catch(() => {
            doPrint(pdfUrl);
          });
      } else {
        doPrint(pdfUrl);
      }
    });
  }
})();

