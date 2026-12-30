// Optional sign-in. Keeps progress in Supabase so it follows the learner to any device.
// Uses: S, get, merge, store, render, push, ref, ready, place, sync, toast, esc, me, touched (app.js)
{
  const { url, key } = CODEIT, SES = 'codeit-session', VER = 'codeit-verifier', OWN = 'codeit-owner';
  const NAMES = { github: 'GitHub', google: 'Google' };
  const box = {
    get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set: (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  let mail = false, asked = null; // email sign-in on; the address a code was sent to
  let providers = []; // the ones switched on in Supabase right now
  let ses = null, last = 0, pulling = null;

  const call = async (path, o = {}) => {
    const res = await fetch(url + path, { ...o, headers: { apikey: key, 'Content-Type': 'application/json', ...o.headers } });
    if (!res.ok) throw Object.assign(new Error('Status ' + res.status), { status: res.status });
    const t = await res.text();
    return t ? JSON.parse(t) : null;
  };
  const keep = s => { ses = s && { access_token: s.access_token, refresh_token: s.refresh_token, expires_at: s.expires_at || Math.floor(Date.now() / 1000) + s.expires_in, user: { id: s.user.id, email: s.user.email || '', name: s.user.user_metadata?.full_name || s.user.user_metadata?.user_name || s.user.name || '' } }; box.set(SES, ses); };

  // ---------- session ----------
  const refresh = async () => {
    const run = async () => {
      const now = box.get(SES); // another tab may have refreshed already
      if (now && now.expires_at - 60 > Date.now() / 1000) { ses = now; return; }
      if (!now) { ses = null; throw Object.assign(new Error('signed out'), { status: 401 }); }
      try { keep(await call('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: now.refresh_token }) })); }
      catch (e) { if (e.status >= 400 && e.status < 500 && e.status !== 429) ended(); throw e; }
    };
    return navigator.locks ? navigator.locks.request('codeit-refresh', run) : run();
  };
  const ended = () => { keep(null); ready = false; ref = null; sync('You have been signed out. Progress is still saved in this browser.'); draw(); };
  const api = async (path, o = {}) => {
    if (ses.expires_at - 60 < Date.now() / 1000) await refresh();
    return call(path, { ...o, headers: { ...o.headers, Authorization: 'Bearer ' + ses.access_token } });
  };

  async function signIn(provider) {
    const v = [...crypto.getRandomValues(new Uint8Array(48))].map(b => b.toString(16).padStart(2, '0')).join('');
    const h = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)));
    const c = btoa(String.fromCharCode(...h)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    box.set(VER, v);
    location.href = url + '/auth/v1/authorize?' + new URLSearchParams({ provider, redirect_to: location.origin + '/', code_challenge: c, code_challenge_method: 's256' });
  }
  async function finish() { // back from GitHub or Google with a one-time code
    const q = new URLSearchParams(location.search), code = q.get('code'), bad = q.get('error_description') || q.get('error');
    if (!code && !bad) return;
    const v = box.get(VER); box.set(VER, null);
    history.replaceState(null, '', location.pathname + location.hash);
    if (bad || !v) { toast('Sign-in did not finish. Please try again.'); return; }
    try { keep(await call('/auth/v1/token?grant_type=pkce', { method: 'POST', body: JSON.stringify({ auth_code: code, code_verifier: v }) })); toast('Signed in. Your progress now follows you.'); }
    catch { toast('Sign-in did not finish. Please try again.'); }
  }

  // Email: we send a short code. No password to remember, and it works inside the installed app.
  const words = e => e.status === 429 ? 'Too many tries. Wait a minute, then try again.' : !e.status ? 'You seem to be offline. Check your connection.' : '';
  async function sendCode(email) {
    await call('/auth/v1/otp', { method: 'POST', body: JSON.stringify({ email, create_user: true }) });
    asked = { email, at: Date.now() };
  }
  async function useCode(token) {
    keep(await call('/auth/v1/verify', { method: 'POST', body: JSON.stringify({ type: 'email', email: asked.email, token }) }));
    asked = null; $('#acct').close(); toast('Signed in. Your progress now follows you.'); draw(); pull();
  }
  document.addEventListener('submit', async e => {
    const f = e.target; if (f.id !== 'mailf' && f.id !== 'codef') return;
    e.preventDefault(); const b = f.querySelector('button'), m = f.querySelector('.merr'), i = f.querySelector('input'); m.textContent = ''; b.disabled = true;
    try { if (f.id === 'mailf') { await sendCode(i.value.trim().toLowerCase()); dialog(); $('#mailcode').focus(); } else await useCode(i.value.replace(/\D/g, '')); }
    catch (x) { m.textContent = words(x) || (f.id === 'mailf' ? 'We could not send a code to that address. Check it and try again.' : 'That code is wrong or has expired. Check it, or ask for a new one.'); b.disabled = false; i.focus(); }
  });

  // ---------- progress ----------
  const read = async () => (await api('/rest/v1/progress?select=items&user_id=eq.' + ses.user.id))?.[0]?.items || {};
  const write = () => api('/rest/v1/progress?on_conflict=user_id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ user_id: ses.user.id, items: S }) });
  // Always read and merge before writing, so a second device's work is never overwritten.
  const both = async () => { const [mine] = merge(await read()); if (mine && !touched) render(); };
  function pull() {
    if (!ses) return Promise.resolve();
    return pulling ||= (async () => {
      try {
        if (box.get(OWN) !== ses.user.id) { // someone else's progress on a shared device must not mix with this one
          if (box.get(OWN)) { S = {}; store(); render(); }
          box.set(OWN, ses.user.id);
        }
        const [mine, theirs] = merge(await read());
        if (mine && !touched) render();
        ref = { set: async () => { await both(); await write(); last = Date.now(); draw(); } };
        place = 'your CodeIt account'; ready = true; last = Date.now();
        if (theirs) push(); else sync('Progress is saved to your CodeIt account.');
      } catch { if (ses) sync('Offline. Progress is saved here and will sync when you are back online.'); }
      pulling = null; draw();
    })();
  }
  async function signOut() {
    try { await both(); await write(); } catch { toast('Could not sync yet, so you are still signed in. Try again when you are online.'); return; }
    api('/auth/v1/logout?scope=local', { method: 'POST' }).catch(() => {});
    ready = false; ref = null; keep(null); box.set(OWN, null); S = {}; store();
    $('#acct').close(); render(); sync('Progress is saved in this browser.'); toast('Signed out. Your progress is safe in your account.'); draw();
  }
  async function remove() {
    try { await api('/rest/v1/rpc/delete_my_account', { method: 'POST', body: '{}' }); } catch { toast('That did not work. Check your connection and try again.'); return; }
    ready = false; ref = null; keep(null); box.set(OWN, null);
    $('#acct').close(); sync('Progress is saved in this browser.'); toast('Account deleted. Progress on this device is kept.'); draw();
  }

  // ---------- interface ----------
  const mailForm = () => asked
    ? `<form id="codef"><p>We sent a code to <strong>${esc(asked.email)}</strong>. It can take a minute, so check your spam folder too.</p><label for="mailcode">Your code</label><div class="row"><input id="mailcode" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9 ]{6,12}" maxlength="12" required><button class="go">Sign in</button></div><p class="merr" role="alert"></p></form><p><button data-s="again">Use another address or get a new code</button></p>`
    : `<form id="mailf">${providers.length ? '<p class="or">or use your email</p>' : ''}<label for="mail">Email address</label><div class="row"><input id="mail" type="email" autocomplete="email" maxlength="200" required><button${providers.length ? '' : ' class="go"'}>Email me a code</button></div><p class="merr" role="alert"></p></form>`;
  const buttons = () => providers.map(p => `<button class="go" data-s="in" data-v="${p}">Continue with ${NAMES[p] || esc(p)}</button>`).join('');
  function draw() {
    const b = $('#who'); b.hidden = false; b.setAttribute('aria-label', ses ? 'Your account' : 'Sign in'); b.title = ses ? 'Your account' : 'Sign in'; b.classList.toggle('on', !!ses);
    $('#whof').hidden = false; $('#whof').textContent = ses ? 'Your account' : 'Sign in';
    if ($('#acct').open && ses) dialog();
    card();
  }
  function card() { // an invitation on the dashboard, only while signed out
    const at = $('.hero'), old = $('#invite'); if (!at || ses) { old?.remove(); return; }
    if (!old) at.insertAdjacentHTML('afterend', `<div class="soft" id="invite"><div class="wrap row sp"><p><strong>Keep your progress on every device.</strong> Signing in is free and optional.</p><button data-s="open">Sign in</button></div></div>`);
  }
  function dialog(ask) {
    const d = $('#acct');
    d.innerHTML = ses
      ? `<h2>Your account</h2><p>${esc(ses.user.name || ses.user.email || 'Signed in')}${ses.user.name && ses.user.email ? '<br><span class="dim">' + esc(ses.user.email) + '</span>' : ''}</p><p>${last ? 'Last synced at ' + new Date(last).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + '.' : 'Not synced yet on this device.'}</p>${ask ? '<p><strong>Delete your account and the progress stored in it?</strong> This cannot be undone.</p><div class="row"><button data-s="gone">Delete it</button><button class="go" data-s="open">Keep it</button></div>' : '<div class="row"><button class="go" data-s="sync">Sync now</button><button data-s="out">Sign out</button><button data-s="ask">Delete account</button></div>'}<p class="small"><a href="/privacy.html">Privacy</a></p><button data-s="shut">Close</button>`
      : `<h2>Sign in to CodeIt</h2><p>Your progress, code and badges will follow you to any phone or computer. What you have done here comes with you.</p>${buttons() ? `<div class="row">${buttons()}</div>` : ''}${mail ? mailForm() : ''}<p class="small">We store your name, email address and progress. <a href="/privacy.html">How we use them</a></p><button data-s="shut">Not now</button>`;
    if (!d.open) d.showModal();
  }
  document.addEventListener('click', e => {
    if (e.target === $('#acct')) { $('#acct').close(); return; }
    const b = e.target.closest('[data-s]'); if (!b) return;
    const a = b.dataset.s;
    if (a === 'open') dialog(); else if (a === 'shut') $('#acct').close(); else if (a === 'ask') dialog(true);
    else if (a === 'in') { b.disabled = true; signIn(b.dataset.v).catch(() => { b.disabled = false; toast('Sign-in could not start. Try again.'); }); }
    else if (a === 'sync') { b.disabled = true; pull().then(() => toast(ready ? 'Up to date' : 'You are offline')); }
    else if (a === 'out') { b.disabled = true; signOut().then(() => { if (ses) dialog(); }); }
    else if (a === 'again') { const w = asked?.email || ''; asked = null; dialog(); $('#mail').value = w; $('#mail').focus(); }
    else if (a === 'gone') { b.disabled = true; remove(); }
  });

  // Sign-in shows only when at least one provider is really switched on, so nobody meets a dead button.
  async function start() {
    if (!providers.length && !mail) {
      try { const on = (await call('/auth/v1/settings')).external || {}; providers = CODEIT.providers.filter(p => on[p]); mail = !!(CODEIT.email && on.email); } catch {}
    }
    if (!providers.length && !mail && !ses) return;
    draw();
    return pull();
  }
  if (url) {
    new MutationObserver(() => { if (providers.length || mail || ses) card(); }).observe($('#app'), { childList: true });
    addEventListener('online', start);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - last > 3e4) start(); });
    ses = box.get(SES);
    finish().then(start);
  }
}
