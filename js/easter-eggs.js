/* ==========================================================================
   Easter eggs — Ctrl+K command palette & Konami code
   A minimal, light-mode take on the original terminal easter egg.
   ========================================================================== */
(function () {
  const overlay = document.getElementById('cmdk-overlay');
  const input = document.getElementById('cmdk-input');
  const log = document.getElementById('cmdk-log');
  const closeBtn = document.getElementById('cmdk-close');

  function open() {
    overlay.classList.add('open');
    input.focus();
  }
  function close() {
    overlay.classList.remove('open');
  }

  function printLine(text, cls) {
    const div = document.createElement('div');
    div.className = 'line ' + (cls || '');
    div.textContent = text;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }
  function printCmd(text) {
    printLine(text, 'cmd');
  }

  const commands = {
    help: () =>
      'Available: help, about, skills, projects, resume, contact, privacy, whoami, ls, clear',
    about: () =>
      'Md Mizan — Cybersecurity student & builder based in Kolkata, India.',
    skills: () => 'Python, JavaScript, TypeScript, Bash, SQL, Linux, AWS, Azure, Docker.',
    whoami: () => 'mizan',
    ls: () => 'about.txt  skills.txt  projects/  resume.pdf  contact.txt  privacy.html',
    projects: () => {
      window.location.hash = '#projects';
      close();
      return 'Opening projects…';
    },
    privacy: () => {
      close();
      window.location.href = 'privacy.html';
      return 'Navigating to Privacy Policy…';
    },
    tracesearch: () => {
      close();
      if (window.openProjectModal) window.openProjectModal('tracesearch');
      return 'Opening TraceSearch details…';
    },
    loosenotion: () => {
      close();
      if (window.openProjectModal) window.openProjectModal('loosenotion');
      return 'Opening LooseNotion details…';
    },
    cybersentinel: () => {
      close();
      if (window.openProjectModal) window.openProjectModal('cybersentinel');
      return 'Opening CyberSentinel details…';
    },
    novault: () => {
      close();
      if (window.openProjectModal) window.openProjectModal('novault');
      return 'Opening NoVAult details…';
    },
    calcverse: () => {
      close();
      if (window.openProjectModal) window.openProjectModal('calcverse');
      return 'Opening CalcVerse details…';
    },
    skylio: () => {
      close();
      if (window.openProjectModal) window.openProjectModal('skylio');
      return 'Opening Skylio details…';
    },
    resume: () => {
      window.location.hash = '#resume';
      close();
      return 'Opening resume…';
    },
    contact: () => {
      window.location.hash = '#contact';
      close();
      return 'Opening contact…';
    },
    clear: () => {
      log.innerHTML = '';
      return null;
    },
  };

  if (overlay && input && log) {
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const raw = input.value.trim();
      if (!raw) return;
      printCmd(raw);
      const key = raw.toLowerCase();
      if (commands[key]) {
        const out = commands[key]();
        if (out) printLine(out, 'ok');
      } else {
        printLine(`command not found: ${raw}`);
      }
      input.value = '';
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });

    document.addEventListener('keydown', (e) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const mod = isMac ? e.metaKey : e.ctrlKey;
      if (mod && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        overlay.classList.contains('open') ? close() : open();
      }
      if (e.key === 'Escape' && overlay.classList.contains('open')) close();
    });

    document.querySelectorAll('[data-open-cmdk]').forEach((btn) =>
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        open();
      })
    );
  }

  /* ---------- Konami code ---------- */
  const konami = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a',
  ];
  let kIndex = 0;
  document.addEventListener('keydown', (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === konami[kIndex]) {
      kIndex++;
      if (kIndex === konami.length) {
        kIndex = 0;
        const flash = document.getElementById('konami-flash');
        if (flash) {
          flash.classList.add('show');
          setTimeout(() => flash.classList.remove('show'), 2200);
        }
      }
    } else {
      kIndex = key === konami[0] ? 1 : 0;
    }
  });
})();
