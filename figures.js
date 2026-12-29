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

// ---------- figure makers ----------
const gbp = n => (n < 0 ? '-£' : '£') + Math.abs(Math.round(n)).toLocaleString('en-GB');
// sliders and a result: rows = [id, label, min, max, start, step], fn(values) returns [big text, sentence, share 0..1]
const calc = (rows, fn) => ({
  html: `<p class="bigout" role="status"></p><div class="bars"><div><i class="cbar"></i></div></div><div class="ctl">${rows.map(r => range(...r)).join('')}</div><p class="cap"></p>`,
  init(r) { const f = () => { const v = rows.map(([i]) => { const e = r.querySelector('#' + i); r.querySelector('#' + i + '-o').textContent = (+e.value).toLocaleString('en-GB'); return +e.value; }), [b, t, s, hot] = fn(...v); r.querySelector('.bigout').textContent = b; r.querySelector('.cap').textContent = t; const c = r.querySelector('.cbar'); c.style.width = Math.max(1, Math.min(100, s * 100)) + '%'; c.className = 'cbar' + (hot ? ' hot' : ''); }; r.oninput = f; f(); }
});
// a small editor: kind is js, sql or html
const play = (kind, tip, code) => ({
  html: `<p class="cap" style="margin-top:0">${tip}</p><textarea class="pg" id="pg" rows="${code.split('\n').length + 1}" spellcheck="false" autocapitalize="off" aria-label="Code to try"></textarea><div class="row">${kind === 'html' ? '' : '<button class="go" id="pgo">Run it</button>'}<button id="pgr">Reset</button></div><div class="pgout" role="status"></div>`,
  init(r) {
    const t = r.querySelector('.pg'), o = r.querySelector('.pgout'); t.value = code;
    const run = async () => {
      if (kind === 'html') { if (!o.firstChild) o.innerHTML = '<div class="view"></div>'; preview(o.firstChild, t.value); return; }
      if (kind === 'sql') { try { o.innerHTML = grid(sql(t.value)); } catch (e) { o.innerHTML = `<p class="msg x">${esc(e.message)}</p>`; } return; }
      const x = await work(t.value, [['', 'new Promise(ok => setTimeout(() => ok(true), 120))']]); // wait a moment for delayed output
      o.innerHTML = x.err ? `<p class="msg x">${esc(x.err)}</p>` : `<pre>${esc(x.log.join('\n') || 'It ran, but printed nothing. Add a console.log().')}</pre>`;
    };
    if (kind === 'html') { t.oninput = run; run(); } else r.querySelector('#pgo').onclick = run;
    r.querySelector('#pgr').onclick = () => { t.value = code; o.innerHTML = ''; if (kind === 'html') run(); };
    t.onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && kind !== 'html') { e.preventDefault(); run(); } };
  }
});
// fill in the gaps of a sentence; what is typed is saved
const builder = (id, fields, out) => ({
  html: `<div class="ctl">${fields.map((f, i) => `<label for="${id}${i}"><span>${f[0]}</span><input id="${id}${i}" placeholder="${f[1]}"></label>`).join('')}</div><p class="built" role="status"></p><button class="go">Copy it</button>`,
  init(r) {
    const I = [...r.querySelectorAll('input')], b = r.querySelector('.built'), f = () => { b.textContent = out(...I.map((e, i) => e.value.trim() || fields[i][1])); };
    I.forEach((e, i) => { e.value = get('b:' + id + i) || ''; e.oninput = f; e.onchange = () => set('b:' + id + i, e.value.slice(0, 300)); }); f();
    r.querySelector('button').onclick = () => { navigator.clipboard?.writeText(b.textContent).then(() => toast('Copied'), () => toast('Select the text to copy it')); };
  }
});
Object.assign(FIG, {
  'fs1-l2': play('html', 'Edit the page and watch it change. Try turning the h1 into a p.', '<header>\n  <nav><a href="/">Home</a></nav>\n</header>\n<main>\n  <h1>Sourdough for beginners</h1>\n  <p>You need three ingredients.</p>\n</main>'),
  'fs1-l3': play('html', 'Click the label text below: the field gets the focus. Now delete the for attribute and try again.', '<label for="email">Email address</label>\n<input id="email" name="email" type="email" required>\n<button>Create account</button>'),
  'fs2-l3': play('html', 'Change 120px to 60px or 300px and see how many columns fit.', '<style>\n  .cards {\n    display: grid; gap: 8px;\n    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));\n  }\n  .cards div { background: #ffd24a; color: #0a1f4a; padding: 14px; }\n</style>\n<div class="cards">\n  <div>One</div><div>Two</div><div>Three</div><div>Four</div>\n</div>'),
  'fs3-l1': play('js', 'Run it, then change quantity to 1 and run it again.', "const price = 4.5;\nlet quantity = 2;\n\nfunction total(price, quantity) {\n  return price * quantity;\n}\n\nif (total(price, quantity) > 5) {\n  console.log('Free delivery');\n} else {\n  console.log('Delivery is £2');\n}"),
  'fs3-l2': play('js', 'Add a third order, then run it.', "const orders = [\n  { id: 1, item: 'Rye', price: 4 },\n  { id: 2, item: 'Bagel', price: 2 },\n];\n\nconsole.log(orders.map(o => o.item));\nconsole.log(orders.filter(o => o.price > 3));\nconsole.log(orders.reduce((sum, o) => sum + o.price, 0));"),
  'fs3-l3': play('js', 'Which line prints first? Guess, then run it.', "const wait = ms => new Promise(done => setTimeout(done, ms));\n\nasync function load() {\n  console.log('1. asking the server');\n  await wait(0);\n  console.log('3. data arrived');\n}\n\nload();\nconsole.log('2. the page keeps working');"),
  'fs4-l1': {
    html: '<p class="cap" style="margin-top:0">A pretend terminal. Try: pwd, ls, mkdir shop, cd shop, cd .., help</p><pre class="term" aria-live="polite"></pre><form class="row" style="flex-wrap:nowrap"><label for="tin" style="font-family:var(--mono)">$</label><input id="tin" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1;font-family:var(--mono)"><button class="go">Enter</button></form>',
    init(r) {
      const fs = { '/home/you': ['projects', 'notes.txt'], '/home/you/projects': [] }, o = r.querySelector('.term'), i = r.querySelector('input'); let at = '/home/you'; o.textContent = 'Welcome. Type a command below.\n';
      r.querySelector('form').onsubmit = e => {
        e.preventDefault(); const [c, a] = i.value.trim().split(/\s+/); if (!c) return; let t = '';
        if (c === 'pwd') t = at; else if (c === 'ls') t = fs[at].join('   ') || '(empty)'; else if (c === 'help') t = 'pwd  ls  mkdir <name>  cd <name>  cd ..';
        else if (c === 'mkdir') { if (!a || /[/.]/.test(a)) t = 'mkdir: give it a simple name'; else if (fs[at].includes(a)) t = 'mkdir: ' + a + ' already exists'; else { fs[at].push(a); fs[at + '/' + a] = []; } }
        else if (c === 'cd') { const to = a === '..' ? at.split('/').slice(0, -1).join('/') : at + '/' + a; if (fs[to]) at = to; else t = 'cd: no such folder here'; }
        else t = c + ': command not found. Try help';
        o.textContent += '$ ' + i.value + '\n' + (t ? t + '\n' : ''); o.scrollTop = 1e6; i.value = '';
      };
    }
  },
  'fs5-l2': play('js', 'React compares with ===. Run it to see why push() does not update the screen.', "const todos = ['Learn state'];\n\nconst same = todos;\nsame.push('Build it');\nconsole.log('After push, is it new?', same !== todos);\n\nconst fresh = [...todos, 'Ship it'];\nconsole.log('After spread, is it new?', fresh !== todos);"),
  'fs6-l3': play('js', 'Try to get a bad product past the check.', "function check(body) {\n  if (typeof body.name !== 'string' || !body.name.trim()) return '400: name is required';\n  if (!(typeof body.price === 'number' && body.price > 0)) return '400: price must be above 0';\n  return '201: created';\n}\n\nconsole.log(check({ name: 'Rye', price: 4 }));\nconsole.log(check({ name: '  ', price: 4 }));\nconsole.log(check({ name: 'Rye', price: '4' }));"),
  'fs7-l2': play('sql', 'A real table to query: products has id, name, category and price.', "SELECT category, COUNT(*) AS total, AVG(price) AS average\nFROM products\nGROUP BY category\nORDER BY total DESC;"),
  'se1-l2': play('js', 'A stack and a Map in action. Pop one more time and see what you get.', "const stack = [];\nstack.push('type A');\nstack.push('type B');\nconsole.log('Undo:', stack.pop());\n\nconst stock = new Map([['rye', 3]]);\nstock.set('rye', stock.get('rye') - 1);\nconsole.log('Rye left:', stock.get('rye'));"),
  'se1-l3': play('js', 'Add a folder inside docs and check that it is counted.', "const tree = { name: 'home', children: [\n  { name: 'docs', children: [] },\n  { name: 'photos', children: [{ name: '2026', children: [] }] },\n] };\n\nfunction count(node) {\n  return 1 + node.children.map(count).reduce((a, b) => a + b, 0);\n}\n\nconsole.log('Folders:', count(tree));"),
  'se2-l3': play('js', 'Two pointers. Try your own name.', "function isPalindrome(s) {\n  let i = 0, j = s.length - 1;\n  while (i < j) {\n    console.log('compare', s[i], s[j]);\n    if (s[i++] !== s[j--]) return false;\n  }\n  return true;\n}\n\nconsole.log(isPalindrome('level'));"),
  'se3-l2': play('js', 'The maths is pure, so testing it takes one line. Break it on purpose.', "const totalOf = items =>\n  items.reduce((s, i) => s + i.price * i.qty, 0);\n\nconst result = totalOf([{ price: 4, qty: 2 }, { price: 1, qty: 3 }]);\nconsole.log(result === 11 ? 'Test passed' : 'Test failed: got ' + result);"),
  'se4-l1': play('js', 'Write one more test, for an empty basket.', "const totalOf = items => items.reduce((s, i) => s + i.price * i.qty, 0);\n\nfunction test(name, fn) {\n  try { fn(); console.log('PASS', name); }\n  catch (e) { console.log('FAIL', name, '-', e.message); }\n}\nfunction expect(got, want) {\n  if (got !== want) throw new Error('got ' + got + ', wanted ' + want);\n}\n\ntest('adds up price times quantity', () => {\n  expect(totalOf([{ price: 4, qty: 2 }]), 8);\n});"),
  'se5-l2': calc([['l1', 'New links a day (thousands)', 10, 5000, 1000, 10], ['l2', 'Times each link is opened', 1, 100, 10]], (n, o) => { const w = n * 1000 / 86400, rd = w * o; return [Math.round(rd).toLocaleString('en-GB') + ' reads a second', `That is about ${Math.max(1, Math.round(w)).toLocaleString('en-GB')} new links a second, each opened ${o} times. ${rd < 1000 ? 'One database can handle this.' : rd < 20000 ? 'Time to think about a cache.' : 'You need a cache, and probably read replicas too.'}`, Math.log10(rd + 1) / 4.2, rd >= 1000]; }),
  'bz1-l1': builder('ps', [['Who?', 'Mobile hairdressers'], ['struggle to...', 'answer booking texts'], ['because...', 'their hands are busy'], ['today they...', 'reply late at night']], (a, b, c, d) => `${a} struggle to ${b} because ${c}, and today they ${d}.`),
  'bz1-l3': builder('po', [['For...', 'mobile hairdressers'], ['who need...', 'to take bookings while they work'], ['Product name', 'SnipBook'], ['is a...', 'booking assistant'], ['that...', 'replies to clients for you'], ['Unlike...', 'texting back at night'], ['it...', 'confirms in seconds']], (a, b, c, d, e, f, g) => `For ${a} who need ${b}, ${c} is a ${d} that ${e}. Unlike ${f}, it ${g}.`),
  'bz2-l1': calc([['r1', 'Revenue £', 500, 20000, 5000, 100], ['r2', 'Cost of sales %', 0, 80, 20], ['r3', 'Running costs £', 0, 15000, 3200, 100]], (r, c, k) => { const g = r * (1 - c / 100), p = g - k; return [gbp(p) + (p < 0 ? ' loss' : ' profit'), `Gross profit is ${gbp(g)}, a ${100 - c}% gross margin. After running costs you ${p < 0 ? 'lose' : 'keep'} ${gbp(Math.abs(p))}, or ${Math.round(p / r * 100)}% of revenue.`, Math.abs(p) / r, p < 0]; }),
  'bz2-l3': calc([['w1', 'Cash in bank £', 0, 50000, 9000, 500], ['w2', 'Money in a month £', 0, 10000, 1000, 100], ['w3', 'Money out a month £', 0, 10000, 2500, 100]], (c, i, o) => { const b = o - i, m = b > 0 ? c / b : Infinity; return [b > 0 ? m.toFixed(1) + ' months of runway' : 'You are not burning cash', b > 0 ? `You lose ${gbp(b)} a month. ${m < 6 ? 'Under six months: act now.' : 'Six months or more: keep watching it.'}` : `You add ${gbp(-b)} a month.`, b > 0 ? m / 24 : 1, m < 6]; }),
  'bz3-l2': calc([['v1', 'Problems you prevent a month', 1, 20, 2], ['v2', 'What each one costs them £', 5, 200, 35, 5], ['v3', 'Your price £', 2, 200, 12]], (n, c, p) => { const v = n * c; return [(v / p).toFixed(1) + ' times their money back', `You save them ${gbp(v)} a month for ${gbp(p)}. ${v / p >= 5 ? 'An easy yes. You could probably charge more.' : v / p >= 2 ? 'Reasonable, if you can prove the saving.' : 'Hard to sell: they barely gain.'}`, v / p / 10, v / p < 2]; }),
  'bz3-l3': calc([['e1', 'Contribution a month £', 1, 60, 10], ['e2', 'Churn a month %', 1, 25, 5], ['e3', 'Cost to win a customer £', 5, 400, 40, 5]], (c, h, a) => { const l = c / (h / 100), q = l / a; return ['LTV is ' + q.toFixed(1) + ' times CAC', `A customer stays about ${(100 / h).toFixed(0)} months and brings in ${gbp(l)}. You earn back the ${gbp(a)} in ${Math.ceil(a / c)} months. ${q >= 3 ? 'That passes the three-times rule of thumb.' : 'That is below the three-times rule of thumb.'}`, q / 8, q < 3]; }),
  'bz4-l1': builder('hl', [['Who is it for?', 'mobile hairdressers'], ['What gets better?', 'Fewer missed bookings'], ['Without...', 'stopping mid-haircut'], ['Button text', 'Start free trial']], (a, b, c, d) => `${b}, without ${c}. Made for ${a}. [${d}]`),
  'bz5-l1': calc([['t1', 'Self-employed income in a year £', 0, 120000, 800, 100]], n => [n > 90000 ? 'Self Assessment and VAT' : n > 1000 ? 'Register for Self Assessment' : 'Usually nothing to register', n > 90000 ? 'Over £90,000 of taxable turnover in 12 months, VAT registration is required too. Check GOV.UK for current rules.' : n > 1000 ? 'Over £1,000 in a tax year, you register as a sole trader. Check GOV.UK for current rules.' : 'Up to £1,000 a year is covered by the trading allowance. You can still choose to register.', n / 120000, n > 90000]),
  'bz5-l2': calc([['i1', 'Hours', 1, 160, 10], ['i2', 'Rate £ an hour', 10, 200, 40, 5], ['i3', 'VAT % (0 if not registered)', 0, 20, 0, 20], ['i4', 'Deposit %', 0, 50, 30, 5]], (h, r, v, d) => { const n = h * r, t = n * (1 + v / 100); return [gbp(t) + ' to invoice', `${gbp(n)} for the work${v ? ' plus ' + gbp(t - n) + ' VAT' : ''}. Ask for ${gbp(t * d / 100)} up front and ${gbp(t * (1 - d / 100))} on delivery.`, d / 100]; }),
  'bz5-l3': calc([['s1', 'People it helps', 1, 200, 40], ['s2', 'How much it helps (1 to 5)', 1, 5, 3], ['s3', 'Days to build', 1, 60, 5]], (p, h, d) => { const s = p * h / d; return ['Score ' + s.toFixed(1), s >= 20 ? 'Big win for the effort. Do this soon.' : s >= 5 ? 'Worth comparing with your other ideas.' : 'A lot of work for a small gain. Can you make it smaller?', s / 40, s < 5]; })
});
