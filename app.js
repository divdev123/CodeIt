// App: state, routing and views. Curriculum lives in fullstack.js, engineering.js and business.js.
const $ = q => document.querySelector(q), app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const TRACKS = {
  fs: ['Full stack developer', 'Start here. From your first page to a live product with accounts and a database.'],
  se: ['Software engineer', 'The computer science, design and teamwork that turn a developer into an engineer.'],
  bz: ['Finance and marketing', 'Find customers, know your numbers, price it, launch it and run it.']
};
const KIND = { l: 'Lesson', c: 'Challenge', q: 'Quiz', p: 'Project' };

// ---------- steps ----------
const STEPS = STAGES.flatMap(s => [
  ...s.lessons.map((l, i) => ({ id: s.id + '-l' + (i + 1), kind: 'l', title: l[0], s, i })),
  ...s.challenges.map((c, i) => ({ id: s.id + '-c' + (i + 1), kind: 'c', title: c.t, s, i })),
  { id: s.id + '-q', kind: 'q', title: 'Check what you know', s },
  { id: s.id + '-p', kind: 'p', title: s.project.t, s }]);
const stepBy = Object.fromEntries(STEPS.map(x => [x.id, x]));
const stepsOf = s => STEPS.filter(x => x.s === s);

// ---------- saved state: key -> [value, time]. The newest time wins when two devices merge ----------
const KEY = 'code-to-customer-v1';
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
const get = k => S[k]?.[0];
function set(k, v) { S[k] = [v, Date.now()]; store(); push(); }
function store() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }
function merge(o) { // returns [changed here, has news for the other side]
  let mine = false, theirs = false;
  for (const k of new Set([...Object.keys(o), ...Object.keys(S)])) {
    const a = S[k]?.[1] || 0, b = o[k]?.[1] || 0;
    if (b > a) { S[k] = o[k]; mine = true; } else if (a > b) theirs = true;
  }
  if (mine) store();
  return [mine, theirs];
}
let place = 'your Claude account'; // named in the footer
let ref = null, ready = false, busy = false, again = false, timer;
function push() {
  if (!ready) return;
  clearTimeout(timer);
  timer = setTimeout(async () => {
    if (busy) { again = true; return; }
    busy = true;
    try { await ref.set({ v: 1, items: JSON.stringify(S) }); sync('Progress is saved to ' + place + '.'); }
    catch { sync('Could not reach your account. Progress is saved in this browser.'); }
    busy = false;
    if (again) { again = false; push(); }
  }, 1200);
}
const sync = t => { $('#sync').textContent = t; };
async function cloud() {
  try {
    if (!window.claude?.use) return;
    const [u, d] = await Promise.all([claude.use('user'), claude.use('db')]);
    const id = u && d && await u.id();
    if (!id) return;
    ref = d.doc('data/users/' + id + '/progress');
    ref.onSnapshot(snap => {
      const cached = snap.metadata?.fromCache;
      let other = {};
      if (snap.exists) { try { other = JSON.parse(snap.data().items); } catch {} }
      const [mine, theirs] = merge(other);
      if (!cached) { ready = true; sync('Progress is saved to ' + place + '.'); if (theirs) push(); }
      if (mine && !touched) render();
    }, () => { ready = false; sync('Progress is saved in this browser.'); });
  } catch {}
}

// ---------- progress ----------
const done = id => !!get('d:' + id);
const day = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function active() { const k = 'day:' + day(); set(k, (get(k) || 0) + 1); }
function complete(id) {
  if (done(id)) return false;
  const lv = level()[0];
  set('d:' + id, true); set('last', id); active();
  const st = stepBy[id], all = stepsOf(st.s).every(x => done(x.id)), up = level()[0];
  toast(up > lv ? `+${XP[st.kind]} XP. You reached level ${up}!` : `${KIND[st.kind]} complete, +${XP[st.kind]} XP`);
  if (st.kind !== 'l' || all) burst(all ? 40 : 18);
  if (all) stageWon(st.s);
  me();
  return true;
}
const XP = { l: 10, c: 20, q: 15, p: 50 };
const xp = () => STEPS.reduce((a, x) => a + (done(x.id) ? XP[x.kind] : 0), 0) + (get('tx') || 0) + Object.keys(CHECK).filter(k => get('n:' + k)).length * 2;
const level = () => { const v = xp(); return [Math.floor(v / 125) + 1, v % 125, v]; };
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function me() { const n = streak(); $('#me').innerHTML = `<span class="${n ? 'on' : ''}" title="Day streak">${icon('flame')}<span class="sr" aria-label="${n} day streak">${n}</span></span><span title="Experience points">${icon('star')}${xp()}<i>XP</i></span>`; }
function burst(n) { // code symbols thrown up from the middle of the screen
  if (calm() || !document.body.animate) return;
  const c = ['#22d3ee', '#ffd24a', '#ff9ccb', '#ffb169', '#6fe3ac'], g = ['<', '>', '/', '{', '}', ';', '( )'], host = $('#won').open ? $('#won') : document.body;
  for (let i = 0; i < n; i++) {
    const b = document.createElement('span'); b.className = 'bit'; b.setAttribute('aria-hidden', 'true'); b.textContent = g[i % g.length];
    b.style.cssText = `left:50vw;top:55vh;color:${c[i % c.length]}`; host.append(b);
    const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * Math.min(innerWidth * .45, 420), x = Math.cos(a) * d, y = Math.sin(a) * d * .7 - 120, t = Math.random() * 720 - 360;
    b.animate([{ transform: 'translate(-50%,-50%) scale(.3)' }, { transform: `translate(${x}px,${y}px) rotate(${t / 2}deg) scale(1.2)`, offset: .45, easing: 'ease-in' }, { transform: `translate(${x * 1.15}px,${y + innerHeight * .6}px) rotate(${t}deg)`, opacity: 0 }], { duration: 1300 + Math.random() * 700, easing: 'cubic-bezier(.1,.8,.3,1)' }).onfinish = () => b.remove();
  }
}
const built = s => { const l = stepsOf(s); return share(l) / l.length; };
function stageWon(s) {
  const d = $('#won'), n = nextStep();
  d.innerHTML = `<h2 id="wont">Stage complete</h2><p>${esc(s.title)} is now part of your product.</p>${scene(STAGES, x => [built(x), false], s.id)}<form method="dialog"><button class="go">${n ? 'Keep building' : 'Finish'}</button></form>`;
  if (!d.open) d.showModal();
  burst(40);
}
function streak() {
  const d = new Date(); let n = 0;
  if (!get('day:' + day(d))) d.setDate(d.getDate() - 1);
  while (get('day:' + day(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function longest() { let best = 0, run = 0, prev = 0; for (const k of Object.keys(S).filter(k => k.startsWith('day:') && get(k)).sort()) { const t = Date.UTC(...k.slice(4).split('-').map((v, i) => i === 1 ? v - 1 : +v)); run = t - prev === 864e5 ? run + 1 : 1; prev = t; best = Math.max(best, run); } return best; }
const share = l => l.filter(x => done(x.id)).length;
const nextStep = () => { const last = stepBy[get('last')], i = last ? STEPS.indexOf(last) : 0; return STEPS.slice(i).find(x => !done(x.id)) || STEPS.find(x => !done(x.id)); };
let tt; function toast(t) { const o = $('#toast'); o.textContent = ''; void o.offsetWidth; o.textContent = t; clearTimeout(tt); tt = setTimeout(() => { $('#toast').textContent = ''; }, 2600); }

// ---------- text and code formatting ----------
function paint(code, lang) {
  if (lang === 'html') return esc(code).replace(/(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?[\w-]+)|(&quot;.*?&quot;)/g, (m, c, t, s) => `<span class="${c ? 'c' : t ? 'k' : 's'}">${m}</span>`);
  const kw = lang === 'sql' ? /^(select|from|where|group|by|order|limit|as|and|or|desc|asc|count|sum|avg|min|max|like|not)$/i : /^(const|let|var|function|return|if|else|for|while|of|in|new|class|constructor|async|await|try|catch|throw|import|export|from|default|switch|case|break|typeof|type|this|null|true|false|undefined|delete|SELECT|FROM|WHERE|JOIN|ON|GROUP|BY|ORDER|LIMIT|CREATE|TABLE|AS|DESC|PRIMARY|KEY|NOT|NULL|REFERENCES|CHECK|UNIQUE|INTEGER|TEXT|SERIAL|GET|POST|PATCH|DELETE)$/;
  let out = '', last = 0;
  for (const m of code.matchAll(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|--\s[^\n]*|<!--[\s\S]*?-->)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")|(\b\d[\d.]*\b)|([A-Za-z_$][\w$]*)/g)) {
    out += esc(code.slice(last, m.index)); last = m.index + m[0].length;
    const c = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'n' : kw.test(m[4]) ? 'k' : '';
    out += c ? `<span class="${c}">${esc(m[0])}</span>` : esc(m[0]);
  }
  return out + esc(code.slice(last));
}
const inl = t => t.split('~').map((p, i) => i % 2 ? '<code>' + esc(p) + '</code>' : esc(p).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(\S[^*]*?)\*/g, '<em>$1</em>')).join('')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const md = t => t.split('~~~').map((p, i) => i % 2
  ? '<pre tabindex="0"><code>' + paint(p.replace(/^\n|\n$/g, '')) + '</code></pre>'
  : p.trim().split(/\n\s*\n/).filter(Boolean).map(b => {
      const L = b.trim().split('\n');
      return L.every(x => x.startsWith('- ')) ? '<ul>' + L.map(x => '<li>' + inl(x.slice(2)) + '</li>').join('') + '</ul>' : '<p>' + inl(L.join(' ')) + '</p>';
    }).join('')).join('');

// ---------- small practice SQL engine: one table, SELECT WHERE GROUP BY ORDER BY LIMIT ----------
const PRODUCTS = [['Rye loaf', 'bread', 4.2], ['Sourdough', 'bread', 4.8], ['Bagel', 'bread', 1.5], ['Baguette', 'bread', 2], ['Carrot cake', 'cake', 3.6], ['Victoria sponge', 'cake', 3.9], ['Brownie', 'cake', 2.5], ['Coffee', 'drink', 2.8], ['Tea', 'drink', 2]].map((r, i) => ({ id: i + 1, name: r[0], category: r[1], price: r[2] }));
function sql(q) {
  q = q.replace(/--[^\n]*/g, ' ').trim().replace(/;\s*$/, '').replace(/\s+/g, ' ');
  const m = q.match(/^select (.+?) from (\w+)(?: where (.+?))?(?: group by (.+?))?(?: order by (.+?))?(?: limit (\d+))?$/i);
  if (!m) throw Error('I could not read that query. Check the order: SELECT, FROM, WHERE, GROUP BY, ORDER BY, LIMIT.');
  if (m[2].toLowerCase() !== 'products') throw Error('There is no table called ' + m[2] + '. Try products.');
  const cols = Object.keys(PRODUCTS[0]);
  const col = c => { c = c.trim().toLowerCase(); if (!cols.includes(c)) throw Error('There is no column called ' + c + '.'); return c; };
  let rows = PRODUCTS;
  if (m[3]) {
    const test = t => {
      const x = t.trim().match(/^(\w+)\s*(<=|>=|<>|!=|=|<|>| like )\s*('([^']*)'|-?[\d.]+)$/i);
      if (!x) throw Error('I could not read this condition: ' + t.trim());
      const c = col(x[1]), op = x[2].trim().toLowerCase(), v = x[4] !== undefined ? x[4] : Number(x[3]);
      if (op === 'like') { const re = new RegExp('^' + String(v).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$', 'i'); return r => re.test(r[c]); }
      return r => ({ '=': r[c] === v, '!=': r[c] !== v, '<>': r[c] !== v, '<': r[c] < v, '>': r[c] > v, '<=': r[c] <= v, '>=': r[c] >= v })[op];
    };
    const ors = m[3].split(/ or /i).map(o => o.split(/ and /i).map(test));
    rows = rows.filter(r => ors.some(a => a.every(f => f(r))));
  }
  const items = m[1].split(',').flatMap(p => {
    p = p.trim();
    if (p === '*') return cols.map(c => ({ as: c, c }));
    const f = p.match(/^(count|sum|avg|min|max)\s*\(\s*(\*|\w+)\s*\)(?: (?:as )?(\w+))?$/i);
    if (f) return { as: (f[3] || f[1] + (f[2] === '*' ? '' : '_' + f[2])).toLowerCase(), f: f[1].toLowerCase(), c: f[2] === '*' ? '*' : col(f[2]) };
    const n = p.match(/^(\w+)(?: (?:as )?(\w+))?$/i);
    if (!n) throw Error('I could not read this column: ' + p);
    return { as: (n[2] || n[1]).toLowerCase(), c: col(n[1]) };
  });
  const by = m[4] ? m[4].split(',').map(col) : null;
  const agg = (it, g) => { if (!it.f) return g[0]?.[it.c]; if (it.f === 'count') return g.length; const v = g.map(r => r[it.c]), sum = v.reduce((a, b) => a + b, 0); return it.f === 'sum' ? sum : it.f === 'avg' ? sum / v.length : it.f === 'min' ? v.reduce((a, b) => a < b ? a : b) : v.reduce((a, b) => a > b ? a : b); };
  let groups;
  if (by || items.some(i => i.f)) {
    const bad = items.find(i => !i.f && !(by || []).includes(i.c));
    if (bad) throw Error('Add ' + bad.c + ' to GROUP BY, or remove it from SELECT.');
    const G = new Map();
    for (const r of rows) { const k = JSON.stringify((by || []).map(c => r[c])); G.set(k, [...(G.get(k) || []), r]); }
    groups = [...G.values()];
  } else groups = rows.map(r => [r]);
  let out = groups.map(g => [Object.fromEntries(items.map(i => [i.as, agg(i, g)])), g]);
  if (m[5]) {
    const keys = m[5].split(',').map(k => { const x = k.trim().match(/^(.+?)(?: (asc|desc))?$/i), n = x[1].toLowerCase().replace(/\s/g, ''); const f = n.match(/^(count|sum|avg|min|max)\((\*|\w+)\)$/); const it = f ? { f: f[1], c: f[2] } : null; if (!it && !items.some(i => i.as === n)) col(n); return [it ? r => agg(it, r[1]) : r => n in r[0] ? r[0][n] : r[1][0][n], /desc/i.test(x[2] || '') ? -1 : 1]; });
    out.sort((a, b) => { for (const [f, d] of keys) { const x = f(a), y = f(b); if (x !== y) return x < y ? -d : d; } return 0; });
  }
  out = out.map(o => o[0]);
  return m[6] ? out.slice(0, +m[6]) : out;
}

// ---------- running challenges ----------
function work(code, tests) { // runs learner code in a separate worker with a time limit
  return new Promise(res => {
    const src = 'const __log=[];for(const k of ["log","info","warn","error"])console[k]=(...a)=>{if(__log.length<100)__log.push(a.map(x=>{try{return typeof x==="string"?x:JSON.stringify(x)}catch{return String(x)}}).join(" "))};\n' + code +
      '\n;(async()=>{const __r=[];' + tests.map(t => `try{__r.push([!!(await (${t[1]}))])}catch(e){__r.push([false,String(e)])}`).join('') + 'postMessage({r:__r,log:__log})})();';
    let w, url;
    const end = x => { clearTimeout(T); w?.terminate(); URL.revokeObjectURL(url); res(x); };
    const T = setTimeout(() => end({ err: 'Your code took too long. Look for a loop that never ends, or a loop inside a loop.' }), 4000);
    try {
      url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
      w = new Worker(url);
      w.onmessage = e => end(e.data);
      w.onerror = e => { e.preventDefault(); const n = e.lineno - 1; end({ err: (e.message || 'The code could not run').replace(/^Uncaught /, '') + (n > 0 && n <= code.split('\n').length ? ' (line ' + n + ')' : '') }); };
    } catch { end({ err: 'This browser blocked the code runner. Try another browser.' }); }
  });
}
function preview(host, code) { // learner HTML in a shadow root, with scripts and event attributes removed
  const doc = new DOMParser().parseFromString(code, 'text/html');
  doc.querySelectorAll('script,iframe,object,embed,link,meta,base').forEach(e => e.remove());
  doc.querySelectorAll('*').forEach(e => [...e.attributes].forEach(a => { if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) e.removeAttribute(a.name); }));
  const root = host.shadowRoot || host.attachShadow({ mode: 'open' }), box = document.createElement('div');
  box.style.cssText = 'padding:14px;font:16px/1.5 system-ui,sans-serif';
  box.append(...doc.body.childNodes);
  root.replaceChildren(...doc.head.querySelectorAll('style'), box);
  root.onclick = e => { if (e.target.closest('a')) e.preventDefault(); };
  root.onsubmit = e => e.preventDefault();
  return root;
}
async function check(ch, code, host) {
  if (ch.k === 'js') return work(code, ch.tests);
  if (ch.k === 'sql') { try { const rows = sql(code); const o = await work('const rows=' + JSON.stringify(rows) + ';', ch.tests); return { ...o, rows }; } catch (e) { return { err: e.message }; } }
  const root = preview(host, code), css = q => getComputedStyle(root.querySelector(q));
  return { r: ch.tests.map(t => { try { return [!!t[1](root, css)]; } catch { return [false]; } }) };
}
const grid = rows => rows.length ? `<div class="scroll" tabindex="0"><table><thead><tr>${Object.keys(rows[0]).map(k => `<th>${esc(k)}</th>`).join('')}</tr></thead><tbody>${rows.slice(0, 20).map(r => `<tr>${Object.values(r).map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '<p>No rows came back.</p>';

// ---------- views ----------
const NAV = [['dashboard', 'Dashboard'], ['curriculum', 'Curriculum'], ['projects', 'Projects'], ['trivia', 'Trivia'], ['library', 'Library']];
let touched = false, skillTrack = 'fs', QZ = null, libQ = '', libT = '';
const medal = s => `<span class="medal" style="--f:${built(s)}"><span>${icon(s.id)}</span></span>`;
const ring = (f, r = 42) => `<svg class="ring" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="${r}"/>${f > 0 ? `<circle class="v" cx="48" cy="48" r="${r}" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100 - Math.min(1, f) * 100}"/>` : ''}</svg>`;
const BADGES = [
  ['library', 'First lesson', 'Read one lesson', () => STEPS.some(x => x.kind === 'l' && done(x.id))],
  ['fs1', 'It runs', 'Pass a coding challenge', () => STEPS.some(x => x.kind === 'c' && done(x.id))],
  ['trivia', 'Quick thinker', 'Pass a stage quiz', () => STEPS.some(x => x.kind === 'q' && done(x.id))],
  ['projects', 'Builder', 'Finish a project', () => STEPS.some(x => x.kind === 'p' && done(x.id))],
  ['flag', 'Stage one', 'Complete a whole stage', () => STAGES.some(s => built(s) === 1)],
  ['flame', 'Week of fire', 'Learn 7 days in a row', () => longest() >= 7],
  ['star', 'Perfect round', 'Score 10 out of 10 in trivia', () => get('best') === 10],
  ['fs8', 'Full stack', 'Finish the first track', () => STAGES.filter(s => s.track === 'fs').every(s => built(s) === 1)],
  ['se5', 'Engineer', 'Finish the second track', () => STAGES.filter(s => s.track === 'se').every(s => built(s) === 1)],
  ['bz5', 'Founder', 'Finish the third track', () => STAGES.filter(s => s.track === 'bz').every(s => built(s) === 1)]];
function badgeOf(b) { // progress towards a badge: [now, needed]
  const kind = { 'First lesson': 1, 'It runs': 1, 'Quick thinker': 1, 'Builder': 1 }[b[1]]; if (kind) return [b[3]() ? 1 : 0, 1];
  if (b[1] === 'Stage one') { const m = Math.max(...STAGES.map(built)), s = STAGES.find(s => built(s) === m); return [share(stepsOf(s)), stepsOf(s).length]; }
  if (b[1] === 'Week of fire') return [Math.min(7, longest()), 7]; if (b[1] === 'Perfect round') return [get('best') || 0, 10];
  const t = { 'Full stack': 'fs', Engineer: 'se', Founder: 'bz' }[b[1]], l = STEPS.filter(x => x.s.track === t); return [share(l), l.length];
}
const cell = (x, now) => `<a class="cell${done(x.id) ? ' d' : ''}${x === now ? ' now' : ''}" href="#${x.id}" title="${esc(KIND[x.kind] + ': ' + x.title)}" aria-label="${esc(KIND[x.kind] + ': ' + x.title + (done(x.id) ? ', done' : ''))}"></a>`;

let part = null, openStage = null, curF = 'all', curQ = '', projF = 'all', libS = false;
function partInfo(n = STAGES.filter(s => built(s) === 1).length) {
  const s = STAGES.find(s => s.id === part);
  if (!s) return `<strong>${n ? n + ' of 18 parts built.' : 'This is your blueprint.'}</strong> Tap a part to see what builds it.`;
  const next = stepsOf(s).find(x => !done(x.id));
  return `<strong>${esc(s.title)}</strong>, ${Math.round(built(s) * 100)}% built. ${esc(s.sum)} <a href="#${(next || stepsOf(s)[0]).id}">${next ? 'Build it' : 'Look back'}</a>`;
}
// one question a day, from the stages reached so far
function daily() {
  const k = 'dq:' + day(), saved = get(k), at = STAGES.indexOf((nextStep() || STEPS.at(-1)).s), pool = STAGES.slice(0, at + 1).flatMap(s => s.quiz.map((_, i) => s.id + '-' + i));
  const n = [...day()].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7), [ref, pick] = saved ? saved.split('|') : [pool[n % pool.length], null];
  const [sid, i] = ref.split('-'), q = STAGES.find(s => s.id === sid).quiz[i], ord = [0, 1, 2, 3].sort((a, b) => (n * (a + 3) % 11) - (n * (b + 3) % 11) || a - b);
  return `<div class="wrap band"><h2>Question of the day</h2><p style="font-size:20px">${esc(q[0])}</p><div class="opts two">${ord.map(o => `<button data-a="daily" data-v="${ref}|${o}" ${saved ? 'disabled' : ''} class="${saved ? (o === 0 ? 'y' : o === +pick ? 'x' : '') : ''}">${esc(q[1][o])}</button>`).join('')}</div>${saved ? `<p role="status"><strong>${+pick === 0 ? 'Correct, +3 XP.' : 'Not this time.'}</strong> ${esc(q[2])} Come back tomorrow for another.</p>` : ''}</div>`;
}
function stagePanel(s) {
  const n = stepsOf(s).find(x => !done(x.id));
  return `<div class="panel" id="panel"><div class="row sp"><h3>${esc(s.title)}</h3>${n ? `<a class="btn go" href="#${n.id}">${share(stepsOf(s)) ? 'Continue' : 'Start'} stage</a>` : ''}</div><p>${esc(s.sum)}</p><ul class="steps">${stepRows(s)}</ul></div>`;
}
const stepRows = s => stepsOf(s).map(x => `<li><a class="${done(x.id) ? 'd' : ''}" href="#${x.id}"><span class="tick">${icon(done(x.id) ? 'check' : KICON[x.kind])}</span><span>${esc(x.title)}</span><small>${done(x.id) ? 'Done' : XP[x.kind] + ' XP'}</small></a></li>`).join('');
function dashboard() {
  const n = nextStep(), total = STEPS.length, got = share(STEPS), hpw = get('hpw') || 10;
  const left = STAGES.reduce((a, s) => { const l = stepsOf(s); return a + s.hours * (1 - share(l) / l.length); }, 0);
  const end = new Date(); end.setDate(end.getDate() + Math.ceil(left / hpw * 7));
  const wk = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return `<i class="${get('day:' + day(d)) ? 'd' : ''}" title="${day(d)}">${'SMTWTFS'[d.getDay()]}</i>`; }).join('');
  const mine = STAGES.filter(s => s.track === skillTrack), open = mine.find(s => s.id === openStage) || (n && mine.includes(n.s) ? n.s : mine[0]);
  const kn = mine.flatMap(s => s.skills.map((_, i) => get('k:' + s.id + '-' + i) ?? built(s) === 1));
  const today = get('day:' + day()) || 0, goal = get('goal') || 3, [lv, into] = level(), st = streak(), parts = STAGES.filter(s => built(s) === 1).length;
  return LAND.top() + `<div class="hero deep"><div class="wrap"><div><h1>${got ? 'Welcome back. Let\u2019s build.' : 'Learn to build it, then learn to sell it.'}</h1>
    ${n ? `<div class="next"><h3>${esc(n.title)}</h3><p>${got ? 'Your next step' : 'Your first step'}: a ${KIND[n.kind].toLowerCase()} in ${esc(n.s.title)}, worth ${XP[n.kind]} XP</p><a class="btn big go" href="#${n.id}">${got ? 'Continue' : 'Start learning'}</a></div>` : '<div class="next"><h3>You finished every step.</h3><p>Now keep your product alive. That is the real course.</p></div>'}</div>
    <figure class="build">${scene(STAGES, s => [built(s), n && n.s === s])}<figcaption><div id="part" role="status">${partInfo(parts)}</div><button data-a="full" aria-pressed="false">See it finished</button></figcaption></figure></div></div>
  <div class="soft"><div class="wrap band today">
    <div><span class="rw">${ring(today / goal)}<b>${today}</b></span><div><h3>${today >= goal ? 'Goal reached today' : 'Today\u2019s goal'}</h3><label for="goal">Steps a day </label><select id="goal">${[1, 3, 5, 8].map(g => `<option ${g === goal ? 'selected' : ''}>${g}</option>`).join('')}</select></div></div>
    <div><span class="rw" style="--rc:var(--bz)">${ring(into / 125)}<b>${lv}</b></span><div><h3>Level ${lv}</h3>${125 - into} XP to level ${lv + 1}</div></div>
    <div><span style="font-size:44px;color:var(--bz);line-height:0">${icon('flame')}</span><div><strong data-n="${st}">${st}</strong>day streak</div><div class="week" role="img" aria-label="Your last seven days">${wk}</div></div>
    <div><span style="font-size:44px;color:var(--fs);line-height:0">${icon('clock')}</span><div><strong>${end.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</strong>finish date, ${Math.round(left)} hours left</div><div class="lab2"><label for="hpw">Hours a week </label><input id="hpw" type="number" min="1" max="80" value="${hpw}"></div></div></div></div>
  ${daily()}<div class="soft"><div class="wrap band ${skillTrack}"><h2>Your path</h2><p>Tap a stage to open it.</p>
    <div class="tabs">${Object.entries(TRACKS).map(([k, t]) => `<button class="${k}" data-a="skills" data-v="${k}" aria-pressed="${k === skillTrack}">${t[0]}</button>`).join('')}</div>
    <ol class="trail" tabindex="0" aria-label="Stages in this track">${STAGES.filter(s => s.track === skillTrack).map((s, i, a) => { const y = i % 2; return `<li class="${built(s) === 1 ? 'd' : ''}">${i < a.length - 1 ? `<svg class="go2" viewBox="0 0 142 120" preserveAspectRatio="none" aria-hidden="true"><path d="M48 ${y ? 78 : 42}C80 ${y ? 78 : 42} 62 ${y ? 42 : 78} 94 ${y ? 42 : 78}"/></svg>` : ''}<a class="node" href="#${s.id}-l1" data-a="stage" data-v="${s.id}" aria-expanded="${s === open}">${n && n.s === s ? '<span class="here">You are here</span>' : ''}${medal(s)}<span>${esc(s.title)}</span></a></li>`; }).join('')}</ol>
    ${stagePanel(open)}</div></div><div class="wrap band ${skillTrack}">
    <h2>What you will be able to do</h2><p>Finishing a stage ticks its skills. Tick one yourself if you already have it.</p><div class="row skm"><span class="meter"><i style="width:${kn.filter(Boolean).length / kn.length * 100}%"></i></span><strong id="skn">${kn.filter(Boolean).length} of ${kn.length}</strong></div>
    <div class="skills">${STAGES.filter(s => s.track === skillTrack).map(s => { const all = built(s) === 1; return `<div><h3><a href="#${s.id}-l1">${esc(s.title)}</a></h3>${s.skills.map((k, i) => { const id = 'k:' + s.id + '-' + i; return `<label class="ck"><input type="checkbox" data-c="${id}" ${get(id) ?? all ? 'checked' : ''}>${esc(k)}</label>`; }).join('')}</div>`; }).join('')}</div></div>
  <div class="soft"><div class="wrap band"><h2>Badges</h2><p id="binfo" role="status">Tap a badge to see how to earn it. ${BADGES.filter(b => b[3]()).length} of ${BADGES.length} earned</p><ul class="badges">${BADGES.map(b => { const d = b[3](); return `<li class="${d ? 'd' : ''}"><button data-a="badge" data-v="${BADGES.indexOf(b)}"><span>${icon(b[0])}</span><h3>${b[1]}</h3><small>${d ? 'Earned' : badgeOf(b).join(' of ')}</small></button></li>`; }).join('')}</ul></div></div>` + LAND.stages();
}
const chips = (name, now, list) => `<div class="tabs fs">${list.map(([v, t]) => `<button data-a="${name}" data-v="${v}" aria-pressed="${v === now}">${t}</button>`).join('')}</div>`;
const state = s => { const g = built(s); return g === 1 ? 'done' : g ? 'doing' : 'todo'; };
function curriculum() {
  return `<div class="wrap band"><h1>Curriculum</h1><p style="margin-top:12px">18 stages in order, each with lessons, coding challenges, a quiz and a project. Nothing is locked, so skip what you already know.</p>
  <label for="cq" class="sr2">Search the curriculum</label><input id="cq" type="search" placeholder="Search lessons, such as flexbox or pricing" value="${esc(curQ)}" style="width:min(460px,100%)">${chips('curf', curF, [['all', 'All stages'], ['doing', 'In progress'], ['todo', 'Not started'], ['done', 'Finished']])}<div id="cur">${curList()}</div></div>`;
}
function curList() {
  const n = nextStep(), q = curQ.trim().toLowerCase(), hit = s => !q || (s.title + ' ' + s.sum + ' ' + stepsOf(s).map(x => x.title).join(' ') + ' ' + s.skills.join(' ')).toLowerCase().includes(q);
  const out = Object.entries(TRACKS).map(([k, t]) => { const l = STAGES.filter(s => s.track === k && hit(s) && (curF === 'all' || state(s) === curF)); return l.length ? `<section class="${k}"><div class="trackh"><h2>${t[0]}</h2><p>${t[1]}</p></div><div class="line">${l.map(s => { const a = stepsOf(s), g = share(a); return `<div class="stage${g === a.length ? ' d' : ''}">${medal(s)}<details ${q || (n && n.s === s) ? 'open' : ''}><summary><div><h3>${esc(s.title)}</h3><small>${g} of ${a.length} steps, about ${s.hours} hours</small></div></summary><div class="in"><p>${esc(s.sum)}</p><ul class="steps">${stepRows(s)}</ul></div></details></div>`; }).join('')}</div></section>` : ''; }).join('');
  return out || '<p style="margin-top:20px">No stages match. Clear the search, or choose All stages.</p>';
}
const tasks = s => s.project.todo.filter((_, i) => get('t:' + s.id + '-p-' + i)).length;
const pstate = s => { const c = tasks(s); return c === s.project.todo.length ? 'done' : c ? 'doing' : 'todo'; };
function projects() {
  const c = f => STAGES.filter(s => pstate(s) === f).length;
  return `<div class="wrap band"><h1>Projects</h1><p style="margin-top:12px">One for each stage. Open a project to see its tasks, and tick them off right here.</p>
  ${chips('projf', projF, [['all', 'All 18'], ['todo', 'To build (' + c('todo') + ')'], ['doing', 'Building (' + c('doing') + ')'], ['done', 'Finished (' + c('done') + ')']])}
  ${Object.entries(TRACKS).map(([k, t]) => { const l = STAGES.filter(s => s.track === k && (projF === 'all' || pstate(s) === projF)); return l.length ? `<section class="${k}"><div class="trackh"><h2>${t[0]}</h2></div>${l.map(s => { const id = s.id + '-p', n = tasks(s), m = s.project.todo.length, url = get('u:' + id) || ''; return `<details class="pj"><summary><span class="tick">${icon(s.id)}</span><div><h3>${esc(s.project.t)}</h3><small>${esc(s.project.d)}</small><span class="meter"><i data-pm="${id}" style="width:${n / m * 100}%"></i></span></div><strong data-pc="${id}">${n} of ${m}</strong></summary><div class="in">${s.project.todo.map((x, j) => `<label class="ck"><input type="checkbox" data-c="t:${id}-${j}" ${get('t:' + id + '-' + j) ? 'checked' : ''}>${esc(x)}</label>`).join('')}<div class="row" style="margin-top:14px"><a class="btn go" href="#${id}">Open project page</a>${/^https?:\/\//.test(url) ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(url)}</a>` : ''}</div></div></details>`; }).join('')}</section>` : ''; }).join('') || '<p>Nothing here yet.</p>'}</div>`;
}
function library() {
  const types = [...new Set(STAGES.flatMap(s => s.res.map(r => r[2])))];
  return `<div class="wrap band"><h1>Library</h1><p style="margin-top:10px">The lessons and quizzes in this app are original. They were written to follow the topics these sources teach, and each stage links to them so you can go deeper. Most are free; the notes say when one isn't.</p>
  <div class="row"><input id="lq" type="search" placeholder="Search resources" aria-label="Search resources" value="${esc(libQ)}"><select id="lt" aria-label="Type of resource"><option value="">All types</option>${types.map(t => `<option ${t === libT ? 'selected' : ''}>${t}</option>`).join('')}</select><button data-a="saved" aria-pressed="${libS}">${icon('star')} Saved</button></div><div id="lib">${libList()}</div></div>`;
}
function libList() {
  const q = libQ.toLowerCase();
  const out = STAGES.map(s => { const r = s.res.filter(r => (!libT || r[2] === libT) && (!libS || get('f:' + s.id + '-' + s.res.indexOf(r))) && (r.join(' ') + s.title).toLowerCase().includes(q)); return r.length ? `<section class="${s.track}" style="margin-top:30px"><h2 style="color:var(--t);font-size:21px">${esc(s.title)}</h2><div class="list">${resRows(r, s)}</div></section>` : ''; }).join('');
  return out || `<p style="margin-top:24px">${libS ? 'Nothing saved here yet. Press the star beside a resource to keep it.' : 'Nothing matches. Try a shorter word, or choose All types.'}</p>`;
}
const resRows = (r, s) => r.map(x => `<div class="item nk"><div><h3><a href="${x[1]}" target="_blank" rel="noopener">${esc(x[0])}</a></h3><p>${esc(x[3])}</p></div><span class="row" style="flex-wrap:nowrap"><span class="dim">${x[2]}</span><button class="fav" data-a="fav" data-v="${s.id}-${s.res.indexOf(x)}" aria-pressed="${!!get('f:' + s.id + '-' + s.res.indexOf(x))}" aria-label="Save ${esc(x[0])}">${icon('star')}</button></span></div>`).join('');

// ---------- quiz and trivia ----------
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const allQ = f => STAGES.filter(f).flatMap(s => s.quiz.map((_, i) => [s.id, i]));
const wrongs = () => allQ(() => true).filter(q => get('w:' + q.join('-')));
const newQuiz = (list, id) => { QZ = { id, list: list.map(q => [...q, mix([0, 1, 2, 3])]), i: 0, pick: null, right: 0, run: 0, half: !stepBy[id], cut: [] }; };
function quizView() {
  const z = QZ;
  if (z.i >= z.list.length) {
    const st = stepBy[z.id], pass = z.right / z.list.length >= .8;
    return `<div class="quiz" role="status"><div class="score"><span class="rw" style="--rc:var(${pass ? '--ok' : '--bz'})">${ring(z.right / z.list.length)}<b>${z.right}/${z.list.length}</b></span><div><h2>${pass ? (st ? 'Passed' : 'Strong round') : 'Not quite there yet'}</h2><p>${pass ? 'You can explain this. Now use it.' : st ? 'You need 4 out of 5 to pass. Look back at the lessons, then try again.' : 'Missed questions are saved, so you can practise only those.'}${st ? '' : ` You earned ${z.right} XP.`}</p><div class="row"><button class="${pass && st ? '' : 'go'}" data-a="requiz">${st ? 'Try again' : 'Play again'}</button>${st && pass ? `<a class="btn go" href="#${st.s.id}-p">Go to the project</a>` : ''}${st ? '' : '<button data-a="leave">Choose another round</button>'}</div></div></div></div>`;
  }
  const [sid, qi, ord] = z.list[z.i], s = STAGES.find(s => s.id === sid), q = s.quiz[qi], ans = z.pick !== null;
  const timed = z.id === 'speed' && !ans;
  return `<div class="quiz">${z.id === 'speed' ? `<div class="clock${timed ? ' run' : ''}"><i></i></div>` : ''}<div class="row" style="flex-wrap:nowrap;margin-bottom:18px"><span class="meter"><i style="width:${(z.i + (ans ? 1 : 0)) / z.list.length * 100}%"></i></span>${z.run > 1 ? `<span class="combo">${z.run} in a row</span>` : ''}</div><p class="dim" style="margin-bottom:6px">Question ${z.i + 1} of ${z.list.length}${stepBy[z.id] ? '' : ', from ' + esc(s.title)}</p><h2>${esc(q[0])}</h2><div class="opts">${ord.map(o => `<button data-a="pick" data-v="${o}" ${ans || z.cut.includes(o) ? 'disabled' : ''} class="${ans ? (o === 0 ? 'y' : o === z.pick ? 'x' : '') : ''}">${esc(q[1][o])}</button>`).join('')}</div>${!ans && z.half ? '<button data-a="half">50:50, remove two wrong answers</button>' : ''}${ans ? `<div role="status"><p class="msg ${z.pick === 0 ? 'y' : 'x'}">${z.pick === 0 ? 'Correct' : (z.pick < 0 ? 'Time is up. ' : '') + 'The answer is: ' + esc(q[1][0])}</p><p>${esc(q[2])}</p><button class="go" data-a="nextq">${z.i + 1 === z.list.length ? 'See your score' : 'Next question'}</button></div>` : ''}</div>`;
}
function trivia() {
  if (MG) return `<div class="wrap band">${matchView()}</div>`;
  if (QZ && !QZ.id.includes('-')) return `<div class="wrap band">${quizView()}</div>`;
  const w = wrongs().length, best = get('best');
  return `<div class="wrap band"><h1>Trivia</h1><p style="margin-top:10px">Ten random questions a round, and 1 XP for each right answer. A few minutes a day keeps old stages fresh.${best ? ' Your best round so far is ' + best + ' out of 10.' : ''}</p><div class="rounds">${[['all', 'Everything', 'Questions from all 18 stages', 'star'], ...Object.entries(TRACKS).map(([k, t]) => [k, t[0], allQ(s => s.track === k).length + ' questions in this pool', { fs: 'fs1', se: 'se1', bz: 'bz2' }[k]]), ['speed', 'Speed round', '15 seconds a question. No looking things up.', 'clock'], ['match', 'Match the pairs', get('mb') ? 'Your best is ' + get('mb') + ' seconds. Beat it.' : 'Pair six terms with their meanings, fast.', 'projects'], ['wrong', 'Questions I missed', w ? w + ' waiting. A right answer clears one.' : 'None right now. Wrong answers collect here.', 'flag']].map(r => `<button class="${TRACKS[r[0]] ? r[0] : 'fs'}" data-a="trivia" data-v="${r[0]}" ${r[0] === 'wrong' && !w ? 'disabled' : ''}><span class="tick">${icon(r[3])}</span><h3>${r[1]}</h3><p>${r[2]}</p></button>`).join('')}</div></div>`;
}
let MG = null, tick = 0;
function startMatch() { const p = mix(PAIRS).slice(0, 6); MG = { p, cards: mix(p.flatMap((x, i) => [[i, 0, x[0]], [i, 1, x[1]]])), got: [], sel: null, bad: [], t: Date.now(), end: 0 }; }
function matchView() {
  const m = MG;
  if (m.end) return `<div class="quiz" role="status"><p class="bigout">${m.end} second${m.end === 1 ? '' : 's'}</p><h2>${m.best ? 'A new best' : 'All matched'}</h2><p>You earned 6 XP. The terms change every round.</p><div class="row"><button class="go" data-a="trivia" data-v="match">Play again</button><button data-a="leave">Choose another round</button></div></div>`;
  return `<div class="row sp"><h2>Match each term with its meaning</h2><button data-a="leave">Stop</button></div><div class="match">${m.cards.map(([i, k, t], n) => `<button data-a="card" data-v="${n}" class="${m.got.includes(i) ? 'y' : m.bad.includes(n) ? 'x' : ''}${k ? '' : ' term'}" ${m.got.includes(i) ? 'disabled' : ''} aria-pressed="${m.sel === n}">${esc(t)}</button>`).join('')}</div>`;
}
function clock() { // starts the countdown for the speed round
  clearTimeout(tick); const z = QZ;
  if (!z || z.id !== 'speed' || z.pick !== null || z.i >= z.list.length) return;
  tick = setTimeout(() => { if (QZ === z && z.pick === null && $('.clock.run')) answer(-1); }, 15000);
}
function answer(o) {
  const z = QZ; z.pick = o; touched = true; const k = 'w:' + z.list[z.i].slice(0, 2).join('-');
  if (o === 0) { z.right++; z.run++; if (get(k)) set(k, 0); } else { z.run = 0; set(k, 1); }
  z.cut = []; render(); $('[data-a=nextq]').focus();
}
function startTrivia(v) { if (v === 'match') { startMatch(); return; } newQuiz(mix(v === 'wrong' ? wrongs() : allQ(s => v === 'all' || v === 'speed' || s.track === v)).slice(0, 10), v); }

// ---------- one step ----------
let QC = {};
function quick(id) {
  const c = CHECK[id]; if (QC.id !== id) QC = { id, ord: mix(c.s ? c.s.map((_, i) => i) : [...Array(c.length - 2).keys()]), got: [], bad: null, pick: null };
  const q = QC, won = c.s ? q.got.length === c.s.length : q.pick !== null, why = `<p role="status"><strong>${c.s || q.pick === 0 ? 'Exactly.' : 'Not quite: ' + esc(c[1]) + '.'}</strong> ${esc(c.s ? c.w : c.at(-1))}</p>`;
  return `<h3>${c.s ? esc(c.o) : 'Quick check'}</h3>${c.s ? `<p>Tap them from first to last.</p><div class="order">${q.ord.map(i => `<button data-a="ord" data-v="${i}" ${q.got.includes(i) ? 'disabled' : ''} class="${q.got.includes(i) ? 'y' : q.bad === i ? 'x' : ''}">${q.got.includes(i) ? '<b>' + (q.got.indexOf(i) + 1) + '</b>' : ''}${esc(c.s[i])}</button>`).join('')}</div>` : `<p>${esc(c[0])}</p><div class="order">${q.ord.map(i => `<button data-a="qc" data-v="${i}" ${won ? 'disabled' : ''} class="${won ? (i === 0 ? 'y' : i === q.pick ? 'x' : '') : ''}">${esc(c[i + 1])}</button>`).join('')}</div>`}${won ? why : ''}`;
}
function quickWon(id) { if (!get('n:' + id)) { set('n:' + id, true); toast('+2 XP'); me(); } }
function stepView(x) {
  const s = x.s, i = STEPS.indexOf(x), prev = STEPS[i - 1], next = STEPS[i + 1];
  const head = `<p class="crumb"><a href="#curriculum">Curriculum</a> / ${esc(s.title)}</p><div class="strip">${stepsOf(s).map(y => cell(y, x)).join('')}</div>`;
  const nav = main => `<div class="foot row sp">${prev ? `<a class="btn" href="#${prev.id}">Back</a>` : '<span></span>'}<span class="row">${main}</span></div>`;
  const nx = next ? `<a class="btn" href="#${next.id}">Next step</a>` : '<a class="btn" href="#dashboard">Dashboard</a>';
  if (x.kind === 'l') return `<div id="read"></div><div class="wrap band ${s.track}"><div class="lesson">${head}<h1 style="margin-bottom:22px">${esc(x.title)}</h1>${FIG[x.id] ? `<div class="fig deep" id="fig">${FIG[x.id].html}</div>` : ''}${md(s.lessons[x.i][1])}<div id="qc">${quick(x.id)}</div>${x.i === 0 ? `<details><summary><h3>Resources for this stage</h3></summary><div class="in"><div class="list">${resRows(s.res, s)}</div></div></details>` : ''}${nav(done(x.id) ? nx : '<button class="go" data-a="read">Got it, continue</button>')}</div></div>`;
  if (x.kind === 'q') { if (QZ?.id !== x.id) newQuiz(mix(s.quiz.map((_, i) => [s.id, i])), x.id); return `<div class="wrap band ${s.track}"><div class="quiz">${head}</div>${quizView()}<div class="quiz">${nav(done(x.id) ? nx : '')}</div></div>`; }
  if (x.kind === 'p') { const p = s.project; return `<div class="wrap band ${s.track}"><div class="lesson">${head}<h1 style="margin-bottom:16px">${esc(p.t)}</h1><p>${esc(p.d)}</p><p>Build this on your own computer, with your own editor. Tick each task as you finish it.</p><div class="row skm"><span class="meter"><i data-pm="${x.id}" style="width:${tasks(s) / p.todo.length * 100}%"></i></span><strong data-pc="${x.id}">${tasks(s)} of ${p.todo.length}</strong><button data-a="focus">${icon('clock')} Focus for 25 minutes</button></div>${p.todo.map((t, j) => `<label class="ck"><input type="checkbox" data-c="t:${x.id}-${j}" ${get('t:' + x.id + '-' + j) ? 'checked' : ''}>${esc(t)}</label>`).join('')}<p style="margin-top:18px"><strong>Go further:</strong> ${esc(p.stretch)}</p><label for="url"><strong>Link to your work</strong></label><br><input id="url" type="url" placeholder="https://github.com/you/project" style="width:100%;margin-top:6px" value="${esc(get('u:' + x.id) || '')}"><p id="pst" role="status" style="margin-top:12px">${done(x.id) ? 'Finished. Well done.' : ''}</p>${nav(nx)}</div></div>`; }
  const c = s.challenges[x.i], code = get('c:' + x.id) ?? c.s ?? c.seed;
  return `<div class="wrap band ${s.track}" style="max-width:1500px">${head}<div class="lab"><section><h1 style="font-size:28px;margin-bottom:14px">${esc(c.t)}</h1>${md(c.d)}<details><summary><h3>Show a hint</h3></summary><div class="in">${inl(c.hint)}</div></details><details><summary><h3>Show a solution</h3></summary><div class="in"><p>Try for a while first. Then close this and write it yourself.</p><pre tabindex="0"><code>${paint(c.sol, c.k)}</code></pre></div></details></section>
  <section class="ed"><div class="edit"><pre aria-hidden="true"></pre><textarea id="code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Code editor. Suggestions appear as you type: Tab picks one, Escape hides them. Press Escape, then Tab, to leave.">${esc(code)}</textarea></div><p class="tip">Suggestions appear as you type. Press <b>Tab</b> or tap one to use it.</p><div class="row"><button class="go" data-a="run">Run the tests</button><button data-a="restart">Start again</button></div></section>
  <section class="out">${c.k === 'html' ? '<h3>Preview</h3><div class="view" id="view"></div>' : ''}<h3>Tests</h3><div id="res" role="status"></div><ul class="tests" id="tests">${c.tests.map(t => `<li class="${done(x.id) ? 'y' : ''}">${inl(t[0])}</li>`).join('')}</ul><div id="extra"></div></section></div>${nav(`<span id="cnx">${done(x.id) ? nx : `<a href="#${next.id}">Skip for now</a>`}</span>`)}</div>`;
}

// ---------- router ----------
const here = () => location.hash.slice(1) || 'dashboard';
let shown = '';
function render() {
  const h = here(), x = stepBy[h], view = { dashboard, curriculum, projects, trivia, library }[h];
  const same = shown === h; shown = h;
  app.innerHTML = x ? stepView(x) : (view || dashboard)();
  const cur = x ? 'curriculum' : view ? h : 'dashboard';
  $('#nav').innerHTML = NAV.map(n => `<a href="#${n[0]}" ${n[0] === cur ? 'aria-current="page"' : ''}>${icon(n[0])}${n[1]}</a>`).join('');
  me();
  FIG[h]?.init($('#fig'));
  app.classList.toggle('enter', !same);
  if (!same && !x && h === 'dashboard') centre();
  readBar(); clock();
  if (!$('#paste')) tools();
  if (x?.kind === 'c') editor(x);
  if (!same) scrollTo(0, 0);
}
const tools = () => { $('#reset').innerHTML = '<span class="row"><button data-a="copy">Copy progress</button><button data-a="add">Add progress</button><button data-a="reset">Reset progress</button></span>'; };
function pasteBox(text, note) { // used to move progress between browsers and devices
  $('#reset').innerHTML = `<label for="paste">${note}</label><textarea id="paste" rows="3" spellcheck="false"></textarea><span class="row">${text ? '' : '<button data-a="load">Add it</button>'}<button data-a="keep">Close</button></span>`;
  const p = $('#paste'); p.value = text; p.focus(); if (text) p.select();
}
function readProgress(t) {
  const o = JSON.parse(t), ok = {}, ids = /^(d|c|t|u|k|w|day|n|f|b|dq):[\w-]+$|^(hpw|best|last|tx|goal|mb)$/;
  if (!o || o.app !== KEY || typeof o.items !== 'object') throw Error();
  for (const [k, e] of Object.entries(o.items)) if (ids.test(k) && Array.isArray(e) && Number.isFinite(e[1]) && (e[0] === null || typeof e[0] !== 'object')) ok[k] = [/^(hpw|best|tx|goal)$/.test(k) && e[0] !== null ? Number(e[0]) || 0 : e[0], Math.min(e[1], Date.now())];
  return ok;
}
function centre() { const t = $('.trail'), e = $('.here')?.closest('li'); if (t && e) t.scrollLeft = e.offsetLeft - (t.clientWidth - e.offsetWidth) / 2; }
const readBar = () => { const b = $('#read'); if (b) b.style.transform = `scaleX(${Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))})`; };
addEventListener('scroll', readBar, { passive: true });
function go() { if ($('#find').open) $('#find').close(); if (here() !== 'trivia') MG = null; if ($('#won').open && !stepBy[here()]) $('#won').close(); touched = false; if (QZ && QZ.id !== here()) QZ = null; render(); }
addEventListener('hashchange', go);

let draft, saveNow = () => {};
function editor(x) {
  const c = x.s.challenges[x.i], ta = $('#code'), pre = $('.edit pre'); let free = false;
  const draw = () => { pre.innerHTML = paint(ta.value, c.k) + '\n '; pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; if (c.k === 'html') { const o = preview($('#view'), ta.value), css = q => getComputedStyle(o.querySelector(q)); if (touched) c.tests.forEach((t, i) => { let ok = false; try { ok = !!t[1](o, css); } catch {} $('#tests').children[i].className = ok ? 'y' : ''; }); } };
  saveNow = () => { clearTimeout(draft); if (ta.isConnected && get('c:' + x.id) !== ta.value && ta.value !== c.seed) set('c:' + x.id, ta.value); };
  const changed = () => { touched = true; draw(); clearTimeout(draft); draft = setTimeout(saveNow, 500); }, hint = suggester(ta, c, changed);
  ta.oninput = e => { changed(); hint.typed(e); };
  ta.onblur = () => saveNow();
  ta.onscroll = () => { pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; };
  ta.onkeydown = e => {
    if (hint.key(e)) return;
    const put = t => { e.preventDefault(); ta.setRangeText(t, ta.selectionStart, ta.selectionEnd, 'end'); ta.oninput(); };
    if (e.key === 'Escape') { free = true; return; }
    if (e.key === 'Tab' && !free && !e.shiftKey) put('  ');
    else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); }
    else if (e.key === 'Enter' && !e.isComposing) { const l = ta.value.slice(0, ta.selectionStart).split('\n').pop(), rest = ta.value.slice(ta.selectionEnd), pad = l.match(/^\s*/)[0];
      // between a pair, open a line of its own
      if ((/<[a-z][^<>]*>$/i.test(l) && rest.startsWith('</')) || (/\{$/.test(l) && rest.startsWith('}'))) { put('\n' + pad + '  \n' + pad); ta.selectionStart = ta.selectionEnd -= pad.length + 1; }
      else put('\n' + l.match(/^\s*/)[0] + (/[{([]\s*$/.test(l) ? '  ' : '')); }
    if (e.key !== 'Shift') free = false;
  };
  draw();
  if (c.k === 'sql') $('#extra').innerHTML = '<h3>The products table</h3>' + grid(PRODUCTS);
}
async function run() {
  const x = stepBy[here()], c = x.s.challenges[x.i], b = $('[data-a=run]');
  saveNow(); touched = true; b.disabled = true;
  const o = await check(c, $('#code').value, $('#view'));
  if (stepBy[here()] !== x || !$('#tests')) return;
  $('[data-a=run]').disabled = false;
  const r = o.r || c.tests.map(() => [false]), ok = !o.err && r.every(t => t[0]);
  $('#tests').innerHTML = c.tests.map((t, i) => `<li style="--i:${i}" class="${r[i][0] ? 'y' : 'x'}"><span>${inl(t[0])}</span>${r[i][1] ? `<small>${esc(r[i][1])}</small>` : ''}</li>`).join('');
  $('#tests').classList.add('run');
  $('#res').innerHTML = `<p class="msg ${ok ? 'y' : 'x'}" style="margin-top:8px">${o.err ? esc(o.err) : ok ? 'All tests pass.' : r.filter(t => t[0]).length + ' of ' + r.length + ' tests pass. Read the first one that fails.'}</p>`;
  if (c.k !== 'html') $('#extra').innerHTML = (o.log?.length ? '<h3>Console</h3><pre class="log">' + esc(o.log.join('\n')) + '</pre>' : '') + (c.k === 'sql' ? (o.rows ? '<h3>Your result</h3>' + grid(o.rows) : '') + '<h3>The products table</h3>' + grid(PRODUCTS) : '');
  if (ok) { complete(x.id); const n = STEPS[STEPS.indexOf(x) + 1]; $('#cnx').innerHTML = `<a class="btn go" href="#${n.id}">Next step</a>`; }
}

// ---------- events ----------
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const a = b.dataset.a, v = b.dataset.v, x = stepBy[here()], z = QZ;
  if (a === 'stage') { e.preventDefault(); const sc = $('.trail').scrollLeft; openStage = v; render(); $('.trail').scrollLeft = sc; $(`[data-a=stage][data-v=${v}]`).focus({ preventScroll: true }); $('#panel').scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); }
  else if (a === 'daily') { set('dq:' + day(), v); if (v.endsWith('|0')) { set('tx', (get('tx') || 0) + 3); burst(18); toast('+3 XP'); } render(); }
  else if (a === 'badge') { const bd = BADGES[v], g = badgeOf(bd); $('#binfo').innerHTML = `<strong>${bd[1]}:</strong> ${bd[2].toLowerCase()}. ${bd[3]() ? 'You have earned this one.' : 'You are at ' + g.join(' of ') + '.'}`; if (bd[3]()) burst(10); }
  else if (a === 'curf') { curF = v; render(); $(`[data-a=curf][data-v=${v}]`).focus(); }
  else if (a === 'projf') { projF = v; render(); $(`[data-a=projf][data-v=${v}]`).focus(); }
  else if (a === 'saved') { libS = !libS; b.setAttribute('aria-pressed', libS); $('#lib').innerHTML = libList(); }
  else if (a === 'fav') { const on = !get('f:' + v); set('f:' + v, on); b.setAttribute('aria-pressed', on); toast(on ? 'Saved to your library' : 'Removed'); }
  else if (a === 'half') { z.half = false; z.cut = mix([1, 2, 3]).slice(0, 2); $('.opts').querySelectorAll('button').forEach(o => { o.disabled = z.cut.includes(+o.dataset.v); }); b.remove(); }
  else if (a === 'card') {
    const m = MG, n = +v; if (m.sel === n) m.sel = null; else if (m.sel === null) { m.sel = n; m.bad = []; }
    else { const p = m.cards[m.sel], q = m.cards[n]; if (p[0] === q[0]) { m.got.push(p[0]); m.bad = []; } else m.bad = [m.sel, n]; m.sel = null; }
    if (m.got.length === 6) { m.end = Math.round((Date.now() - m.t) / 1000); m.best = !get('mb') || m.end < get('mb'); if (m.best) set('mb', m.end); set('tx', (get('tx') || 0) + 6); active(); burst(30); me(); }
    render(); ($(`[data-a=card][data-v="${v}"]:not([disabled])`) || $('.match button:not([disabled])') || $('[data-v=match]'))?.focus();
  }
  else if (a === 'qc') { QC.pick = +v; if (QC.pick === 0) quickWon(x.id); $('#qc').innerHTML = quick(x.id); }
  else if (a === 'ord') { const i = +v; if (i === QC.got.length) { QC.got.push(i); QC.bad = null; if (QC.got.length === CHECK[x.id].s.length) quickWon(x.id); } else QC.bad = i; $('#qc').innerHTML = quick(x.id); $('#qc button:not([disabled])')?.focus(); }
  else if (a === 'focus') startFocus(); else if (a === 'unfocus') { clearInterval(fTimer); $('#focus').innerHTML = ''; }
  else if (a === 'find') openFind();
  else if (a === 'skills') { openStage = null; skillTrack = v; render(); centre(); $(`[data-a=skills][data-v=${v}]`).focus(); }
  else if (a === 'full') { const on = $('.build .scene').classList.toggle('full'); b.textContent = on ? 'Back to my build' : 'See it finished'; b.setAttribute('aria-pressed', on); }
  else if (a === 'read') { complete(x.id); location.hash = STEPS[STEPS.indexOf(x) + 1].id; }
  else if (a === 'run') run();
  else if (a === 'restart') { const c = x.s.challenges[x.i], t = $('#code'); t.focus(); t.value = c.seed; t.oninput(); clearTimeout(draft); set('c:' + x.id, c.seed); }
  else if (a === 'pick') {
    answer(+v);
  } else if (a === 'nextq') {
    z.i++; z.pick = null; z.cut = [];
    if (z.i === z.list.length) { if (x) { if (z.right / z.list.length >= .8) complete(x.id); } else { active(); set('tx', (get('tx') || 0) + z.right); if (z.right >= z.list.length * .8) burst(24); me(); if (z.list.length === 10 && z.right > (get('best') || 0)) set('best', z.right); } }
    render(); ($('.opts button') || $('[data-a=requiz]')).focus();
  } else if (a === 'requiz') { if (x) QZ = null; else if (z.id === 'wrong' && !wrongs().length) QZ = null; else startTrivia(z.id); render(); }
  else if (a === 'leave') { QZ = MG = null; render(); }
  else if (a === 'trivia') { startTrivia(v); render(); ($('.opts button') || $('.match button')).focus(); }
  else if (a === 'reset') { $('#reset').innerHTML = 'Erase all progress, code and links? <button data-a="wipe">Erase everything</button> <button data-a="keep">Keep it</button>'; $('[data-a=keep]').focus(); }
  else if (a === 'keep') { tools(); $('[data-a=copy]').focus(); }
  else if (a === 'copy') { saveNow(); const t = JSON.stringify({ app: KEY, items: S }), no = () => pasteBox(t, 'Copy all of this text:'); if (navigator.clipboard?.writeText) navigator.clipboard.writeText(t).then(() => toast('Progress copied. Paste it with Add progress on your other device.'), no); else no(); }
  else if (a === 'add') pasteBox('', 'Paste the progress you copied. It is combined with what is here.');
  else if (a === 'load') { try { const [mine] = merge(readProgress($('#paste').value)); push(); tools(); QZ = null; render(); toast(mine ? 'Progress added' : 'You already had all of that progress'); } catch { toast('That is not copied progress. Use Copy progress first, then paste all of it.'); } }
  else if (a === 'wipe') { clearTimeout(draft); const t = Date.now(); for (const k in S) S[k] = [null, t]; store(); push(); QZ = null; shown = ''; if (here() !== 'dashboard') location.hash = 'dashboard'; else render(); toast('Progress erased'); }
});
document.addEventListener('change', e => {
  const t = e.target, k = t.dataset.c, x = stepBy[here()];
  if (k) {
    set(k, t.checked);
    if (k.startsWith('t:')) {
      const id = k.slice(2, k.lastIndexOf('-')), s = stepBy[id].s, m = s.project.todo.length, n = tasks(s), all = n === m;
      $(`[data-pm="${id}"]`).style.width = n / m * 100 + '%'; $(`[data-pc="${id}"]`).textContent = n + ' of ' + m;
      if (all) complete(id); else if (done(id)) { set('d:' + id, false); me(); }
      if ($('#pst')) $('#pst').textContent = all ? 'Finished. Well done.' : '';
    } else if (k.startsWith('k:')) { const l = [...document.querySelectorAll('.skills input')], n = l.filter(i => i.checked).length; $('#skn').textContent = n + ' of ' + l.length; $('.skm .meter i').style.width = n / l.length * 100 + '%'; }
  } else if (t.id === 'hpw') { const n = Math.min(80, Math.max(1, Math.round(+t.value) || 10)); set('hpw', n); render(); }
  else if (t.id === 'goal') { set('goal', +t.value); render(); $('#goal').focus(); }
  else if (t.id === 'url') set('u:' + x.id, t.value.trim());
  else if (t.id === 'lt') { libT = t.value; $('#lib').innerHTML = libList(); }
});
document.addEventListener('input', e => { if (e.target.id === 'cq') { curQ = e.target.value; $('#cur').innerHTML = curList(); touched = true; } if (e.target.id === 'lq') { libQ = e.target.value; $('#lib').innerHTML = libList(); } if (/^(lq|url|hpw)$/.test(e.target.id)) touched = true; });
addEventListener('pagehide', () => saveNow());

const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S, QZ, skillTrack, libQ, libT }));
const boot = d => { if (d?.S) { merge(d.S); QZ = d.QZ; skillTrack = d.skillTrack; libQ = d.libQ; libT = d.libT; } render(); cloud(); };
if (hot?.ready) hot.ready(boot); else boot(hot?.data);

// ---------- blueprint: tap a part, and a little depth when the pointer moves ----------
document.addEventListener('click', e => {
  const p = e.target.closest('.pc'); if (!p) return;
  e.preventDefault(); if (!p.closest('.build')) return;
  part = p.getAttribute('href').slice(1, 4); $('#part').innerHTML = partInfo(); document.querySelectorAll('.build .pc').forEach(q => q.classList.toggle('sel', q === p));
});
if (!calm() && matchMedia('(hover:hover)').matches) document.addEventListener('pointermove', e => { const h = e.target.closest?.('.hero'), g = $('.build .scene'); if (!h || !g) return; const r = h.getBoundingClientRect(); g.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3)); g.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5).toFixed(3)); }, { passive: true });

// ---------- keys: 1 to 4 answer, / or Ctrl K searches ----------
document.addEventListener('keydown', e => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
  if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) { e.preventDefault(); openFind(); }
  else if (!typing && /^[1-4]$/.test(e.key) && QZ && QZ.pick === null && !$('#find').open) document.querySelectorAll('.quiz .opts button')[e.key - 1]?.click();
});
const PLACES = [...NAV.map(n => [n[1], 'Page', '#' + n[0]]), ...STEPS.map(x => [x.title, KIND[x.kind] + ', ' + x.s.title, '#' + x.id]), ...STAGES.flatMap(s => s.res.map(r => [r[0], 'Resource, ' + r[2].toLowerCase(), r[1]]))];
function openFind() { const d = $('#find'); d.innerHTML = '<label for="fq"><strong>Find anything</strong></label><input id="fq" type="search" autocomplete="off" placeholder="Lesson, challenge, project or resource"><ul class="found"></ul>'; const q = $('#fq'), u = $('.found'); let at = 0;
  const draw = () => { const w = q.value.toLowerCase().split(/\s+/).filter(Boolean), l = PLACES.filter(p => { const t = (p[0] + ' ' + p[1]).toLowerCase(); return w.every(x => t.includes(x)); }).slice(0, 8); at = Math.max(0, Math.min(at, l.length - 1)); u.innerHTML = l.map((p, i) => `<li><a href="${esc(p[2])}" ${p[2][0] === '#' ? '' : 'target="_blank" rel="noopener"'} class="${i === at ? 'on' : ''}">${esc(p[0])}<small>${esc(p[1])}</small></a></li>`).join('') || '<li>Nothing found. Try a shorter word.</li>'; };
  q.oninput = () => { at = 0; draw(); }; q.onkeydown = e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); at += e.key === 'ArrowDown' ? 1 : -1; draw(); } else if (e.key === 'Enter') { e.preventDefault(); u.querySelector('.on')?.click(); } };
  d.onclick = e => { if (e.target === d || e.target.closest('a')) d.close(); }; draw(); if (!d.open) d.showModal(); q.focus(); }

// ---------- focus timer, keeps running while you move between pages ----------
let fTimer = 0;
function startFocus() {
  clearInterval(fTimer); const end = Date.now() + 25 * 6e4;
  $('#focus').innerHTML = `${icon('clock')}<strong role="timer">25:00</strong><button data-a="unfocus">Stop</button>`;
  const f = () => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); $('#focus strong').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); if (!s) { clearInterval(fTimer); $('#focus').innerHTML = ''; toast('25 minutes done. Take a five-minute break.'); burst(24); } };
  fTimer = setInterval(f, 1000);
}

// ---------- light and dark: '' follows the device. Kept per device, not synced ----------
const THEME = 'codeit-theme', device = matchMedia('(prefers-color-scheme: dark)'), root = document.documentElement;
let theme = '';
try { theme = localStorage.getItem(THEME) || ''; } catch {}
if (!/^(light|dark)$/.test(theme)) theme = '';
const isDark = () => (theme || root.dataset.theme || (device.matches ? 'dark' : 'light')) === 'dark';
function showTheme() {
  root.dataset.mode = isDark() ? 'dark' : 'light';
  document.querySelector('meta[name=color-scheme]')?.setAttribute('content', isDark() ? 'dark' : 'only light');
  const b = $('#mode'), t = isDark() ? 'Switch to light mode' : 'Switch to dark mode';
  b.innerHTML = icon(isDark() ? 'sun' : 'moon') + `<span>${isDark() ? 'Light' : 'Dark'}</span>`; b.title = t; b.setAttribute('aria-label', t); $('#theme').value = theme;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', isDark() ? '#0a1f4a' : '#ffffff');
}
function setTheme(v) {
  theme = v;
  try { v ? localStorage.setItem(THEME, v) : localStorage.removeItem(THEME); } catch {}
  showTheme();
}
$('#mode').addEventListener('click', () => setTheme(isDark() ? 'light' : 'dark'));
$('#theme').addEventListener('change', e => setTheme(e.target.value));
device.addEventListener?.('change', showTheme);
new MutationObserver(showTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
showTheme();

// ---------- opening animation ----------
{
  const splash = $('#splash'), still = calm();
  const leave = () => { splash.classList.add('out'); setTimeout(() => splash.remove(), still ? 0 : 600); removeEventListener('keydown', leave); };
  setTimeout(leave, still ? 900 : 2300);
  splash.addEventListener('click', leave);
  addEventListener('keydown', leave);
}
