(() => {
  const trigger = document.querySelector('.menu-toggle');
  const dialog = document.querySelector('#navigation');
  if (!dialog?.showModal || !trigger) return;
  const panel = dialog.querySelector('.drawer');
  const close = dialog.querySelector('.dismiss');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let closing = false;
  function show() {
    if (dialog.open) return;
    document.documentElement.classList.add('nav-open');
    trigger.setAttribute('aria-expanded', 'true');
    dialog.showModal();
    panel.scrollTop = 0;
    close.focus({preventScroll:true});
    requestAnimationFrame(() => {
      if (dialog.open && !closing) dialog.classList.add('visible');
    });
  }
  function hide(immediate = false) {
    if (!dialog.open || closing) return;
    closing = true;
    dialog.classList.remove('visible');
    function finish() {
      document.documentElement.classList.remove('nav-open');
      trigger.setAttribute('aria-expanded', 'false');
      dialog.close();
      trigger.focus({preventScroll:true});
      closing = false;
    }
    if (immediate || reduced.matches || !panel.getAnimations) return finish();
    const transitions = panel.getAnimations();
    if (!transitions.length) return finish();
    Promise.allSettled(transitions.map(a => a.finished)).then(finish);
  }
  trigger.addEventListener('click', show);
  close.addEventListener('click', () => hide());
  dialog.addEventListener('cancel', e => { e.preventDefault(); hide(); });
  dialog.addEventListener('click', e => {
    if (e.target === dialog) hide();
    if (e.target.closest('a')) hide(true);
  });
  window.addEventListener('pagehide', () => hide(true));
  document.documentElement.classList.add('has-menu');
})();
