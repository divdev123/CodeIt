// Installing and offline use. The files sw.js and manifest.webmanifest do the rest.
{
  const button = document.querySelector('#install'), how = document.querySelector('#how');
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let offer = null;

  // Updates: look on opening, on coming back, when the internet returns and every hour. Offer a new version with what changed.
  if ('serviceWorker' in navigator) {
    const had = !!navigator.serviceWorker.controller, note = document.querySelector('#update'), check = document.querySelector('#check');
    let seen = Date.now(), reg = null;
    const look = async force => {
      if (!reg || !navigator.onLine || (!force && (document.hidden || Date.now() - seen < 6e5))) return;
      seen = Date.now(); await reg.update();
    };
    const quiet = () => look().catch(() => {});
    navigator.serviceWorker.register('/sw.js').then(r => { reg = r; check.hidden = false; }).catch(() => {});
    document.addEventListener('visibilitychange', quiet); addEventListener('online', quiet); setInterval(quiet, 36e5);
    navigator.serviceWorker.addEventListener('controllerchange', async () => {
      if (!had) return;
      try { note.querySelector('span').textContent = (await (await fetch('/news.json', { cache: 'no-store' })).json()).new || ''; } catch { /* the notice still works without it */ }
      document.querySelector('#toast').textContent = ''; note.hidden = false;
    });
    note.querySelector('button').addEventListener('click', () => location.reload());
    check.addEventListener('click', async () => {
      if (!navigator.onLine) return toast('You are offline. Connect to check for updates.');
      check.disabled = true;
      try { await look(true); if (!reg.installing && !reg.waiting && note.hidden) toast('You have the newest version.'); }
      catch { toast('Could not check just now. Try again soon.'); }
      check.disabled = false;
    });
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
