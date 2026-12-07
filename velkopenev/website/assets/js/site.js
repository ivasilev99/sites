(() => {
  const header = document.querySelector('.site-header');
  const nav = document.getElementById('nav');
  const btn = document.querySelector('.menu-btn');

  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (btn && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      btn.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
    };
    btn.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); btn.focus(); } });
    window.matchMedia('(min-width: 961px)').addEventListener('change', (m) => { if (m.matches) setOpen(false); });
  }

  // Copy the email address (no mail server needed).
  document.querySelectorAll('[data-copy]').forEach((b) => {
    b.addEventListener('click', async () => {
      const status = b.closest('.mail-panel')?.querySelector('.mail-panel__status');
      try { await navigator.clipboard.writeText(b.dataset.copy); if (status) status.textContent = 'Address copied.'; }
      catch { if (status) status.textContent = b.dataset.copy; }
    });
  });

  // Certificate popup.
  const links = document.querySelectorAll('[data-lightbox]');
  if (links.length) {
    const dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', 'Certificate');
    dlg.innerHTML = '<button class="lightbox__close" type="button" aria-label="Close"><svg class="i"><use href="#i-close"/></svg></button><img alt="">';
    document.body.appendChild(dlg);
    const img = dlg.querySelector('img');
    dlg.querySelector('button').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    links.forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      img.src = a.getAttribute('href');
      img.alt = a.dataset.alt || a.querySelector('img')?.alt || 'Professional Scrum Master I certificate issued to Velko Penev';
      dlg.showModal();
    }));
  }

  document.querySelectorAll('[data-year]').forEach((n) => { n.textContent = new Date().getFullYear(); });
})();
