// Moving figures inside lessons, keyed by step id. Each has html and an init(root) that wires its controls.
const range = (id, label, min, max, v, step = 1) => `<label for="${id}"><span>${label} <output id="${id}-o">${v}</output></span><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
const FIG = {
  'fs1-l1': {
    html: `<div class="net"><div class="end">Browser</div><div class="lane"><i class="pk"></i></div><div class="end srv">Server</div></div><p class="cap" role="status">Press the button to send a request.</p><button class="go">Visit the page</button>`,
    init(r) {
      const say = r.querySelector('.cap'), pk = r.querySelector('.pk'), b = r.querySelector('button'), wait = ms => new Promise(f => setTimeout(f, ms));
      const steps = [['DNS finds the address of example.com.', '', 'dns?'], ['The browser asks: GET /recipes', 'to', 'GET'], ['The server finds the page.', 'at', '...'], ['It answers: 200 OK, with HTML.', 'back', 'HTML'], ['The browser reads the HTML and asks for each image, style and script. The trip repeats for every one.', 'home', 'done']];
      b.onclick = async () => { b.disabled = true; for (const [t, c, l] of steps) { if (!r.isConnected) return; say.textContent = t; pk.className = 'pk on ' + c; pk.textContent = l; await wait(1700); } b.disabled = false; b.textContent = 'Play again'; };
    }
  },
  'fs2-l1': {
    html: `<div class="box"><div class="bd"><div class="pd">content</div></div></div><div class="ctl">${range('bp', 'Padding', 0, 40, 18)}${range('bb', 'Border', 0, 16, 6)}${range('bm', 'Margin', 0, 40, 20)}</div><p class="cap" role="status"></p>`,
    init(r) {
      const q = s => r.querySelector(s), f = () => { const [p, b, m] = ['#bp', '#bb', '#bm'].map(i => { q(i + '-o').textContent = q(i).value + 'px'; return +q(i).value; }); q('.box').style.padding = m + 'px'; q('.bd').style.borderWidth = b + 'px'; q('.pd').style.margin = p + 'px'; q('.cap').innerHTML = `With <code>width: 200px</code>, this box is <strong>${200 + 2 * (p + b)}px</strong> wide. With <code>border-box</code> it stays <strong>200px</strong>.`; };
      r.oninput = f; f();
    }
  },
  'fs2-l2': {
    html: `<div class="flex"><b>1</b><b>2</b><b>3</b></div><div class="pick" data-p="justifyContent"><span>justify-content</span>${['flex-start', 'center', 'space-between', 'flex-end'].map(v => `<button data-v="${v}">${v}</button>`).join('')}</div><div class="pick" data-p="alignItems"><span>align-items</span>${['flex-start', 'center', 'flex-end', 'stretch'].map(v => `<button data-v="${v}">${v}</button>`).join('')}</div>`,
    init(r) {
      const box = r.querySelector('.flex');
      const set = (g, v) => { const old = [...box.children].map(c => c.getBoundingClientRect()); box.style[g.dataset.p] = v; g.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); if (!calm()) [...box.children].forEach((c, i) => { const n = c.getBoundingClientRect(); c.animate([{ transform: `translate(${old[i].x - n.x}px,${old[i].y - n.y}px)` }, {}], { duration: 380, easing: 'cubic-bezier(.3,1.4,.5,1)' }); }); };
      r.querySelectorAll('.pick').forEach(g => { set(g, 'center'); g.onclick = e => { if (e.target.dataset.v) set(g, e.target.dataset.v); }; });
    }
  },
  'se1-l1': {
    html: `<div class="bars" id="bo"></div><div class="ctl">${range('bn', 'Items', 2, 64, 8)}</div><p class="cap">Steps needed. Drag the slider and watch which ones explode.</p>`,
    init(r) {
      const f = () => { const n = +r.querySelector('#bn').value; r.querySelector('#bn-o').textContent = n; const v = [['O(1)', 1], ['O(log n)', Math.ceil(Math.log2(n))], ['O(n)', n], ['O(n log n)', Math.round(n * Math.log2(n))], ['O(n²)', n * n]]; r.querySelector('#bo').innerHTML = v.map(([k, s], i) => `<div><span>${k}</span><i style="width:${Math.max(.6, s / 4096 * 74)}%" class="${i > 3 ? 'hot' : ''}"></i><b>${s.toLocaleString('en-GB')}</b></div>`).join(''); };
      r.oninput = f; f();
    }
  },
  'se2-l2': {
    html: `<p class="cap" role="status">Find 41 among 16 sorted numbers.</p><div class="cellz"></div><button class="go">Check the middle</button>`,
    init(r) {
      const a = [2, 5, 8, 11, 14, 19, 23, 27, 30, 34, 38, 41, 45, 52, 60, 71], T = 41, b = r.querySelector('button'), c = r.querySelector('.cellz'), say = r.querySelector('.cap'); let lo, hi, n;
      const draw = (m, hit) => { c.innerHTML = a.map((v, i) => `<i class="${i === m ? (hit ? 'hit' : 'mid') : i < lo || i > hi ? 'gone' : ''}">${v}</i>`).join(''); };
      const start = () => { lo = 0; hi = a.length - 1; n = 0; draw(); b.textContent = 'Check the middle'; };
      b.onclick = () => { if (b.textContent === 'Start over') { start(); say.textContent = 'Find 41 among 16 sorted numbers.'; return; } const m = (lo + hi) >> 1; n++; if (a[m] === T) { draw(m, true); say.textContent = `Found it in ${n} checks. Looking one by one would take 12.`; b.textContent = 'Start over'; } else { const low = a[m] < T; if (low) lo = m + 1; else hi = m - 1; draw(m); say.textContent = `${a[m]} is too ${low ? 'small, so everything to its left is out' : 'big, so everything to its right is out'}. ${hi - lo + 1} left.`; } };
      start();
    }
  },
  'bz2-l2': {
    html: `<div class="ctl">${range('ep', 'Price £', 3, 40, 12)}${range('ev', 'Variable cost £', 0, 20, 2)}${range('ef', 'Fixed costs £', 50, 1500, 400, 50)}</div><div class="bars"><div><span>Break-even</span><i id="eb"></i><b id="en"></b></div></div><p class="cap" role="status"></p>`,
    init(r) {
      const q = s => r.querySelector(s), f = () => { const [p, v, x] = ['#ep', '#ev', '#ef'].map(i => { q(i + '-o').textContent = q(i).value; return +q(i).value; }), c = p - v, n = c > 0 ? Math.ceil(x / c) : null; q('#eb').style.width = n ? Math.min(70, 2 + n / 200 * 68) + '%' : '70%'; q('#eb').className = !n || n > 150 ? 'hot' : ''; q('#en').textContent = n || 'Never'; q('.cap').innerHTML = n ? `Each customer leaves £${c}, so <strong>${n} customers</strong> cover £${x} a month.` : 'Every sale loses money or leaves nothing. More customers can\'t fix that.'; };
      r.oninput = f; f();
    }
  },
  'bz4-l3': {
    html: `<div class="bars" id="fu"></div><div class="ctl">${range('fv', 'Visitors', 200, 5000, 1000, 100)}${range('fs', 'Sign up %', 1, 20, 5)}${range('fa', 'Finish set-up %', 5, 90, 40, 5)}${range('fp', 'Pay %', 5, 60, 25, 5)}</div><p class="cap">Double the visitors, then try doubling "Finish set-up". Both double your customers, but only one needs a bigger audience.</p>`,
    init(r) {
      const f = () => { const [v, s, a, p] = ['fv', 'fs', 'fa', 'fp'].map(i => { const e = r.querySelector('#' + i); r.querySelector('#' + i + '-o').textContent = e.value; return +e.value; }), n = [v, v * s / 100, v * s * a / 1e4, v * s * a * p / 1e6]; r.querySelector('#fu').innerHTML = ['Visit', 'Sign up', 'Set up', 'Pay'].map((k, i) => `<div><span>${k}</span><i style="width:${Math.max(1, Math.sqrt(n[i] / 5000) * 70)}%" class="${i > 2 ? 'hot' : ''}"></i><b>${Math.round(n[i]).toLocaleString('en-GB')}</b></div>`).join(''); };
      r.oninput = f; f();
    }
  }
};
