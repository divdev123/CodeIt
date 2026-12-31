// Notifications that arrive while CodeIt is closed. Off until the person turns them on, on each device.
{
  const bell = document.querySelector('#bell'), api = CODEIT.url, headers = { apikey: CODEIT.key, 'Content-Type': 'application/json' };
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const able = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const NO = 'codeit-bell-no', QUIET = 'codeit-no-reminders', nudge = document.querySelector('#nudge');
  const flag = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const setFlag = (k, v) => { try { v ? localStorage.setItem(k, '1') : localStorage.removeItem(k); } catch { /* private window */ } };
  let on = false, pub = null;

  const rpc = async (name, body) => { const r = await fetch(`${api}/rest/v1/rpc/${name}`, { method: 'POST', headers, body: JSON.stringify(body) }); if (!r.ok) throw r; };
  // Tells the server this device is active now, so any reminder starts its wait again.
  let told = 0;
  const save = sub => { told = Date.now(); return rpc('save_push', { address: sub.endpoint, site: location.origin, zone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC', remind: !flag(QUIET) }); };
  // The next step's name stays on this device, for the reminder to use.
  const remember = async () => { const n = nextStep(), c = await caches.open('codeit-mine'); await (n ? c.put('/next', new Response(JSON.stringify({ title: n.title, xp: XP[n.kind] }))) : c.delete('/next')); };
  const manager = async () => (await navigator.serviceWorker.ready).pushManager;
  const getKey = async () => { const r = await fetch(`${api}/functions/v1/push`); if (!r.ok) throw r; pub = (await r.json()).key; };
  const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const draw = () => { bell.textContent = on ? 'Turn off notifications' : 'Turn on notifications'; nudge.hidden = !on; nudge.textContent = flag(QUIET) ? 'Turn on study reminders' : 'Turn off study reminders'; if (on) document.querySelector('#hear')?.remove(); };

  async function turnOn() {
    if (!able) return toast(apple && !installed ? 'Add CodeIt to your Home Screen first, then open it there.' : 'This browser can’t show notifications.');
    // ask first, while the tap still counts: iPhones refuse the question later
    if (await Notification.requestPermission() !== 'granted') return toast('Notifications are blocked. Allow them for CodeIt in your settings.');
    let sub = null;
    try {
      if (!pub) await getKey();
      sub = await (await manager()).subscribe({ userVisibleOnly: true, applicationServerKey: bytes(pub) });
      await save(sub); on = true; remember().catch(() => {}); toast('Notifications are on');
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
  nudge.addEventListener('click', async () => {
    const was = !!flag(QUIET); nudge.disabled = true; setFlag(QUIET, !was);
    try { await save(await (await manager()).getSubscription()); toast(was ? 'Study reminders are on' : 'Study reminders are off'); }
    catch { setFlag(QUIET, was); toast('Could not change that. Check your connection and try again.'); }
    nudge.disabled = false; draw();
  });
  const active = async back => {
    if (!on) return;
    remember().catch(() => {}); // when they leave, keep the newest step
    if (back && Date.now() - told > 6e5) save(await (await manager()).getSubscription()).catch(() => {});
  };
  document.addEventListener('visibilitychange', () => active(!document.hidden));
  if (able || apple) bell.hidden = false;

  // Ask on the dashboard, once they have the app or have finished a step. "No thanks" closes it for good.
  const card = () => {
    const at = document.querySelector('.land') || document.querySelector('.hero');
    if (!at || on || !able || !(installed || STEPS.some(x => done(x.id))) || Notification.permission !== 'default' || flag(NO) || document.querySelector('#hear')) return;
    at.insertAdjacentHTML('beforebegin', '<div class="soft" id="hear"><div class="wrap row sp"><p><strong>Can we send you study reminders?</strong> Only when you have been away, plus news of new lessons.</p><span class="row"><button class="go" data-h="on">Turn on notifications</button><button data-h="no">No thanks</button></span></div></div>');
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-h]'); if (!b) return;
    if (b.dataset.h === 'no') { setFlag(NO, true); document.querySelector('#hear').remove(); }
    else press(b);
  });
  if (able) {
    manager().then(m => m.getSubscription()).then(sub => {
      on = !!sub && Notification.permission === 'granted'; draw();
      if (on) { save(sub).catch(() => {}); remember().catch(() => {}); } else card();
      new MutationObserver(card).observe(document.querySelector('main'), { childList: true });
    }).catch(() => {});
  }
}
