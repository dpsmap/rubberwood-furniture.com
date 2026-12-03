(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-nav');
  const body = document.body;

  function closeMenu() {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
    body.classList.remove('menu-open');
  }

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const opening = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(opening));
      menuButton.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
      navigation.classList.toggle('is-open', opening);
      body.classList.toggle('menu-open', opening);
    });
    navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const dialog = document.querySelector('.photo-dialog');
  const dialogTitle = document.querySelector('#dialog-title');
  const dialogFrame = document.querySelector('.photo-dialog__frame');
  const dialogImage = document.querySelector('.photo-dialog__image');
  const closeDialogButton = document.querySelector('.photo-dialog__close');
  if (dialog) {
    document.querySelectorAll('[data-placeholder-view], [data-lightbox-src]').forEach((button) => {
      button.addEventListener('click', () => {
        const imageSource = button.dataset.lightboxSrc;
        if (imageSource && dialogImage) {
          dialogImage.src = imageSource;
          dialogImage.alt = button.dataset.title || 'Moe Mya Chai company photograph';
          dialogImage.hidden = false;
          if (dialogTitle) dialogTitle.textContent = button.dataset.title || 'Illustration';
          if (dialogFrame) dialogFrame.hidden = true;
        } else {
          if (dialogImage) {
            dialogImage.removeAttribute('src');
            dialogImage.hidden = true;
          }
          if (dialogFrame) dialogFrame.hidden = false;
          if (dialogTitle) dialogTitle.textContent = button.dataset.title || 'Replaceable image slot';
        }
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
          body.classList.add('dialog-open');
        }
      });
    });
    const closeDialog = () => {
      if (dialog.open) dialog.close();
      body.classList.remove('dialog-open');
    };
    closeDialogButton?.addEventListener('click', closeDialog);
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeDialog();
    });
    dialog.addEventListener('close', () => body.classList.remove('dialog-open'));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && dialog.open) closeDialog();
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const revealTargets = document.querySelectorAll('.about-copy, .product-card, .gallery-tile, .contact-block');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealTargets.forEach((target) => target.classList.add('reveal'));
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    revealTargets.forEach((target) => observer.observe(target));
  }
})();
