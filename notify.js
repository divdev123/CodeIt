// Notifications that arrive while CodeIt is closed. Off until the person turns them on, on each device.
{
  const bell = document.querySelector('#bell'), api = CODEIT.url, headers = { apikey: CODEIT.key, 'Content-Type': 'application/json' };
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const able = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const NO = 'codeit-bell-no';
  const closed = () => { try { return localStorage.getItem(NO); } catch { return null; } };
  let on = false, pub = null;

  const rpc = async (name, body) => { const r = await fetch(`${api}/rest/v1/rpc/${name}`, { method: 'POST', headers, body: JSON.stringify(body) }); if (!r.ok) throw r; };
  const save = sub => rpc('save_push', { address: sub.endpoint, site: location.origin });
  const manager = async () => (await navigator.serviceWorker.ready).pushManager;
  const getKey = async () => { const r = await fetch(`${api}/functions/v1/push`); if (!r.ok) throw r; pub = (await r.json()).key; };
  const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const draw = () => { bell.textContent = on ? 'Turn off notifications' : 'Turn on notifications'; if (on) document.querySelector('#hear')?.remove(); };

  async function turnOn() {
    if (!able) return toast(apple && !installed ? 'Add CodeIt to your Home Screen first, then open it there.' : 'This browser can’t show notifications.');
    // ask first, while the tap still counts: iPhones refuse the question later
    if (await Notification.requestPermission() !== 'granted') return toast('Notifications are blocked. Allow them for CodeIt in your settings.');
    let sub = null;
    try {
      if (!pub) await getKey();
      sub = await (await manager()).subscribe({ userVisibleOnly: true, applicationServerKey: bytes(pub) });
      await save(sub); on = true; toast('Notifications are on. We only send big news.');
    } catch { await sub?.unsubscribe().catch(() => {}); toast('Could not turn them on. Check your connection and try again.'); }
    draw();
  }
  async function turnOff() {
    try {
      const sub = await (await manager()).getSubscription();
      if (sub) { rpc('drop_push', { address: sub.endpoint }).catch(() => {}); await sub.unsubscribe(); }
      on = false; toast('Notifications are off');
    } catch { toast('Could not turn them off. Try again.'); }
    draw();
  }
  const press = async b => { b.disabled = true; try { await (on ? turnOff() : turnOn()); } finally { b.disabled = false; } };
  bell.addEventListener('click', () => press(bell));
  if (able || apple) bell.hidden = false;

  // In the installed app, offer once with a card that can be closed for good.
  const card = () => {
    const at = document.querySelector('.hero');
    if (!at || on || !able || !installed || Notification.permission !== 'default' || closed() || document.querySelector('#hear')) return;
    at.insertAdjacentHTML('afterend', '<div class="soft" id="hear"><div class="wrap row sp"><p><strong>Hear about new lessons.</strong> We only send big news.</p><span class="row"><button data-h="on">Turn on notifications</button><button data-h="no">No thanks</button></span></div></div>');
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-h]'); if (!b) return;
    if (b.dataset.h === 'no') { try { localStorage.setItem(NO, '1'); } catch { /* private window */ } document.querySelector('#hear').remove(); }
    else press(b);
  });
  if (able) {
    manager().then(m => m.getSubscription()).then(sub => {
      on = !!sub && Notification.permission === 'granted'; draw();
      if (on) save(sub).catch(() => {}); else card();
      new MutationObserver(card).observe(document.querySelector('main'), { childList: true });
    }).catch(() => {});
  }
}
