// Installing and offline use. The files sw.js and manifest.webmanifest do the rest.
{
  const button = document.querySelector('#install'), how = document.querySelector('#how');
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let offer = null;

  // Updates: look for a new version on opening and on coming back, and offer it when it is ready.
  if ('serviceWorker' in navigator) {
    const had = !!navigator.serviceWorker.controller; let seen = Date.now();
    navigator.serviceWorker.register('/sw.js').then(reg => document.addEventListener('visibilitychange', () => {
      if (!document.hidden && Date.now() - seen > 6e5) { seen = Date.now(); reg.update().catch(() => {}); }
    })).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) document.querySelector('#update').hidden = false; });
    document.querySelector('#update button').addEventListener('click', () => location.reload());
  }
  navigator.storage?.persist?.().catch(() => {}); // ask the browser not to clear saved progress

  addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; button.hidden = false; });
  addEventListener('appinstalled', () => { button.hidden = true; how.textContent = ''; });
  if (apple && !installed) button.hidden = false; // iPhone and iPad have no install prompt

  button.addEventListener('click', async () => {
    if (offer) { const o = offer; offer = null; button.hidden = true; await o.prompt(); }
    else how.textContent = 'Tap the Share button in your browser, then choose Add to Home Screen.';
  });
}
