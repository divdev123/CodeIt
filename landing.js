// Two additions to the dashboard: the opening panel at the top, and all 18 stages with pictures at the bottom.
// Stage names, hours and projects come from the curriculum files, so they always match the lessons.
const LAND = (() => {
  const N = '#0a1f4a', C = '#22d3ee', Y = '#ffd24a', P = '#f472b6', PALE = '#d3f4fb', W = '#fff';
  const r = (x, y, w, h, f, q = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${more}/>`;
  const t = (x, y, s, w, size = 10, f = N, a = 'start') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${f}" text-anchor="${a}">${s}</text>`;

  // ---- little project pictures, 220 by 140 ----
  const maze = ['0010000000', '0010000010', '0000111010', '0100101010', '0100001000', '0111100000'];
  const ART = {
    fs3: r(0, 0, 220, 140, Y) + r(36, 20, 140, 130, '#e0a81f', 8) + r(28, 14, 140, 130, W, 8) + t(42, 34, 'Balance', 600, 9) + t(42, 53, '£1,240', 700, 18) + `<circle cx="148" cy="35" r="11" fill="${N}"/><path d="M148 30v10M143 35h10" stroke="#fff" stroke-width="2.4"/>` + [26, 42, 22, 48, 34, 58, 42].map((h, i) => `<g class="bar" style="--i:${i}">${r(42 + i * 17, 140 - h, 12, h, i % 2 ? P : C)}</g>`).join(''),
    se2: r(0, 0, 220, 140, '#cabffd') + r(14, 12, 192, 116, W) + maze.map((row, y) => [...row].map((c, x) => r(14 + x * 19.2, 12 + y * 19.33, 18.2, 18.3, c === '1' ? N : W, 1, c === '1' ? '' : 'stroke="#ded8ff"')).join('')).join('') + `<path class="route" pathLength="100" d="M23.1 117.8V59.8H61.5V98.4H119.1V117.8H195.9" fill="none" stroke="${P}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>` + `<circle cx="23.1" cy="117.8" r="7" fill="${Y}" stroke="${N}" stroke-width="2"/><circle class="goal" cx="195.9" cy="117.8" r="7" fill="${C}" stroke="${N}" stroke-width="2"/>`,
    bz3: r(0, 0, 220, 140, '#b8edf6') + [[18, 'Basic'], [146, 'Team']].map(([x, n]) => r(x, 40, 56, 110, W, 6) + t(x + 28, 58, n, 700, 9, N, 'middle') + t(x + 28, 76, '£?', 700, 15, N, 'middle') + r(x + 11, 88, 34, 3, '#9db3cf') + r(x + 11, 97, 26, 3, '#9db3cf')).join('') + `<g class="pro">${r(76, 14, 68, 136, N, 7)}${t(110, 34, 'Pro', 700, 11, W, 'middle')}${t(110, 58, '£?', 700, 20, Y, 'middle')}${r(90, 72, 40, 3, W)}${r(90, 82, 40, 3, W)}${r(90, 92, 28, 3, W)}${r(88, 106, 44, 18, Y, 5)}${t(110, 119, 'Choose', 700, 9, N, 'middle')}</g>`,
    fs5: r(0, 0, 220, 140, P) + r(40, 14, 140, 26, W, 13) + `<circle cx="58" cy="26" r="5.500" fill="none" stroke="${N}" stroke-width="2.600"/><path d="M62 30l5 5" stroke="${N}" stroke-width="2.600" stroke-linecap="round"/>` + t(74, 30, 'noodles', 600, 11) + `<path d="M60 78h112a54 54 0 0 1-108 8z" fill="#d23f87" opacity=".5"/><ellipse cx="110" cy="78" rx="54" ry="13" fill="#ffa03a"/><path d="M66 76q9-9 18 0t18 0 18 0 18 0 14-2" fill="none" stroke="${Y}" stroke-width="5" stroke-linecap="round"/><circle cx="128" cy="75" r="6" fill="#1f9d6b"/><path d="M56 78q0 52 54 52t54-52q-54 20-108 0z" fill="${W}"/><path d="M56 78q0 52 50 52-32-12-32-45-12-3-18-7z" fill="${PALE}"/><g class="sticks"><path d="M118 76l66-28M124 80l66-22" stroke="${N}" stroke-width="4" stroke-linecap="round"/></g>`,
    se5: r(0, 0, 220, 140, '#ff9f3f') + r(22, 14, 176, 24, W, 12) + t(110, 30, 'your-shop.com/spring/sale…', 600, 10.500, N, 'middle') + `<path class="drop" d="M110 42v13m-6-6 6 7 6-7" stroke="${N}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + r(66, 60, 88, 24, N, 12) + t(110, 76, 'go.to/7x', 700, 12, W, 'middle') + `<path d="M110 84v22M46 106V96h128v10" stroke="${N}" stroke-width="2.500" fill="none"/>` + [[24, W], [88, Y], [152, W]].map(([x, f], i) => `<g class="srv" style="--i:${i}">${r(x, 106, 44, 40, f, 6)}<circle cx="${x + 11}" cy="118" r="3" fill="${N}"/>${r(x + 18, 116.500, 18, 3, N, 1)}</g>`).join(''),
    fs6: r(0, 0, 220, 140, C) + r(46, 18, 128, 118, W, 8) + `<path d="M46 26a8 8 0 0 1 8-8h112a8 8 0 0 1 8 8v16H46z" fill="${N}"/>` + r(70, 10, 5, 16, Y, 2) + r(145, 10, 5, 16, Y, 2) + t(58, 35, 'Tuesday', 700, 11, W) + [['9:00', 'Free', PALE], ['10:30', 'Booked', Y], ['12:00', 'Free', PALE]].map(([a, b, f], i) => `<g class="slot" style="--i:${i}">${r(56, 50 + i * 28, 108, 21, f, 8)}${t(65, 64 + i * 28, a, 700, 9.500)}${t(156, 64 + i * 28, b, 700, 9.500, N, 'end')}</g>`).join('')
  };
  const NAMES = { fs3: 'Budget tracker', se2: 'Route finder', bz3: 'Pricing page', fs5: 'Recipe finder', se5: 'Link shortener', fs6: 'Bookings API' };
  const card = (id, n) => `<a class="lcard k${n}" href="#${id}-p"><svg viewBox="0 0 220 140" aria-hidden="true">${ART[id]}</svg><b>${NAMES[id]}</b></a>`;

  function top() {
    const n = nextStep(), started = share(STEPS) > 0, words = 'Learn to build it, then learn to sell it.'.split(' ');
    const go = n ? [`#${n.id}`, started ? 'Continue learning' : 'Start the first lesson'] : ['#projects', 'See your projects'];
    return `<section class="land" aria-labelledby="landh"><div class="lpanel"><div class="lside">${card('fs3', 1)}${card('se2', 2)}${card('bz3', 3)}</div>
      <div class="lmid"><h2 id="landh"><span class="sr2">Learn to build it, then learn to sell it.</span><span aria-hidden="true">${words.map(w => `<span class="w">${[...w].map(c => `<i>${c}</i>`).join('')}</span>`).join(' ')}</span></h2>
      <p>Full stack development, software engineering, and how to price and market what you make. You build a real project at every stage.</p>
      <a class="lgo" href="${go[0]}">${go[1]}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      <small>${started && n ? 'Next: ' + esc(n.title) : started ? 'You finished every step.' : 'Opens without an account. Progress saves in your browser.'}</small></div>
      <div class="lside">${card('fs5', 4)}${card('se5', 5)}${card('fs6', 6)}</div></div></section>`;
  }

  // ---- isometric drawing: x runs down to the right, y down to the left, z up ----
  const CX = 240, CY = 312, K = .866, S = 250;
  const at = (x, y, z) => [CX + (x - y) * K, CY + (x + y) * .5 - z], pt = p => p.map(n => n.toFixed(1)).join(' ');
  const poly = (ps, f, c = '') => `<path d="M${ps.map(p => pt(at(...p))).join('L')}Z" fill="${f}" class="${c}"/>`;
  const line = (a, b, c = 'dash') => `<path d="M${pt(at(...a))}L${pt(at(...b))}" class="${c}"/>`;
  const slab = (x, y, z, w, d, h, [a, b, c]) => poly([[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]], b) + poly([[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]], c) + poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], a);
  const flat = (x, y, z, s) => `<g transform="matrix(${K} .5 ${-K} .5 ${pt(at(x, y, z))})">${s}</g>`; // drawn on a floor
  const wall = (x, y, z, s) => `<g transform="matrix(${K} .5 0 1 ${pt(at(x, y, z))})">${s}</g>`; // on the left wall
  const side = (x, y, z, s) => `<g transform="matrix(${-K} .5 0 1 ${pt(at(x, y, z))})">${s}</g>`; // on the right wall
  const H = 270, base = `<g class="base">${slab(0, 0, -34, S, S, 24, [N, N, N])}${slab(0, 0, -10, S, S, 10, ['var(--lface)', 'var(--lface)', 'var(--lpale)'])}</g>`;
  const box = [[[0, 0, H], [S, 0, H]], [[S, 0, H], [S, S, H]], [[S, S, H], [0, S, H]], [[0, S, H], [0, 0, H]], [[0, S, 0], [0, S, H]], [[S, 0, 0], [S, 0, H]], [[S, S, 0], [S, S, H]]].map(l => line(...l)).join('');
  const svg = (label, s) => `<svg viewBox="0 20 480 590" role="img" aria-label="${label}">${s}</svg>`;

  function stack() {
    const a = 40, w = 170, h = 22, up = [[14, [Y, '#e3b02c', '#e9b935'], `<g class="ink" transform="rotate(-45 96 87)"><ellipse cx="96" cy="66" rx="34" ry="13"/><path d="M62 66v42c0 7 15 13 34 13s34-6 34-13V66M62 87c0 7 15 13 34 13s34-6 34-13"/></g>`],
      [96, [C, '#12a5bf', '#17b6d1'], `<g transform="rotate(-45 91 91)"><g class="ink big"><path d="M74 62c-12 0-12 6-12 13v7c0 6-3 9-9 9 6 0 9 3 9 9v7c0 7 0 13 12 13M108 62c12 0 12 6 12 13v7c0 6 3 9 9 9-6 0-9 3-9 9v7c0 7 0 13-12 13"/></g><circle cx="83" cy="91" r="4" fill="${N}"/><circle cx="99" cy="91" r="4" fill="${N}"/></g>`],
      [178, ['#fff', '#f99fcd', P], r(8, 8, 154, 18, N, 3) + [Y, P, C].map((f, i) => `<circle cx="${19 + i * 12}" cy="17" r="4" fill="${f}"/>`).join('') + r(16, 36, 58, 8, C, 3) + r(16, 52, 46, 6, '#c3d3e6', 3) + r(16, 65, 50, 6, '#c3d3e6', 3) + `<g class="ink big" style="stroke:#0891b2" transform="rotate(-45 110 110)"><path d="M96 92 78 110l18 18M124 92l18 18-18 18M116 86l-12 48"/></g>`]];
    const post = [[a, a + w], [a + w, a], [a + w, a + w]].map(([x, y]) => line([x, y, 14], [x, y, 178])).join('');
    return svg('A product in three layers: the page people see, the server code, and the database', base + box + post + up.map(([z, f, s], i) => `<g class="lift L${i + 1}">${slab(a, a, z, w, w, h, f)}${flat(a, a, z + h, s)}</g>`).join(''));
  }
  function tree() {
    const spots = [[0, 190], [-108, 280], [108, 280], [-162, 370], [-54, 370], [54, 370], [162, 370]], hue = i => i === 5 ? ['#ffe08a', Y, '#e3ae24'] : i === 0 || i === 2 ? ['#f9a3cf', P, '#db4f94'] : ['var(--lface)', 'var(--lface)', 'var(--lpale)'], q = 35;
    const cube = ([x, y], i) => { x += CX; const v = [[0, -q], [q * K, -q / 2], [q * K, q / 2], [0, q], [-q * K, q / 2], [-q * K, -q / 2]].map(([a, b]) => `${(x + a).toFixed(1)} ${y + b}`), m = `${x} ${y}`, [a, b, c] = hue(i); return `<g class="lift T${i}"><path d="M${v[0]}L${v[1]}L${m}L${v[5]}Z" fill="${a}"/><path d="M${v[5]}L${m}L${v[3]}L${v[4]}Z" fill="${b}"/><path d="M${m}L${v[1]}L${v[2]}L${v[3]}Z" fill="${c}"/></g>`; };
    const link = (a, b, c) => `<path d="M${spots[a][0] + CX} ${spots[a][1]}L${spots[b][0] + CX} ${spots[b][1]}" class="${c}"/>`;
    return svg('A tree of boxes, with the quickest way through it picked out', base + box + line([0, 0, 0], [0, 0, H]) + link(0, 1, 'dash') + link(1, 3, 'dash') + link(1, 4, 'dash') + link(2, 6, 'dash') + link(0, 2, 'way') + link(2, 5, 'way') + spots.map(cube).join(''));
  }
  function shop() {
    const x = 42, y = 26, w = 128, d = 146, h = 122, f = y + d; // walls
    const strip = [...Array(8)].map((_, i) => { const a = x - 6 + i * 17.500, b = a + 17.500; return poly([[a, f, 98], [b, f, 98], [b, f + 22, 78], [a, f + 22, 78]], i % 2 ? W : Y); }).join('');
    const coin = (i, c = '') => { const [a, b] = at(222, 176, i * 11); return `<g class="${c}"><path d="M${a - 27} ${b - 9}v9a27 14 0 0 0 54 0v-9" fill="#e3ae24"/><ellipse cx="${a}" cy="${b - 9}" rx="27" ry="14" fill="${Y}"/></g>`; };
    const sx = x - 14, sw = 116, sy = f - 22, sz = h + 26;
    return svg('A small shop with an open sign and a stack of coins outside', base + box
      + poly([[x, f, h], [x + w, f, h], [x + w, f, 0], [x, f, 0]], '#fff') + poly([[x + w, y, h], [x + w, f, h], [x + w, f, 0], [x + w, y, 0]], PALE) + poly([[x, y, h], [x + w, y, h], [x + w, f, h], [x, f, h]], '#bfeef7')
      + side(x + w, y + 18, h - 24, r(0, 0, 44, 48, '#8fe0ee', 2, `stroke="${N}" stroke-width="2.200"`) + `<path d="M22 0v48" stroke="${N}" stroke-width="2"/>`) + side(x + w, y + 84, h - 24, r(0, 0, 44, 48, '#8fe0ee', 2, `stroke="${N}" stroke-width="2.200"`) + `<path d="M22 0v48" stroke="${N}" stroke-width="2"/>`)
      + `<g class="lift B3">${wall(x, f, h, r(10, 60, 66, 44, '#8fe0ee', 2, `stroke="${N}" stroke-width="2.200"`) + [P, Y, '#ff9f3f', C].map((k, i) => r(15 + i * 15, 78 - i % 2 * 5, 11, 26 + i % 2 * 5, k, 2)).join(''))}</g>`
      + `<g class="lift B5">${wall(x, f, h, r(88, 46, 32, 76, '#12a5bf', 2, `stroke="${N}" stroke-width="2.200"`) + r(93, 52, 22, 32, PALE, 2) + `<circle cx="95" cy="94" r="2.600" fill="${Y}"/>`)}</g>`
      + `<g class="lift B4">${strip}</g>`
      + `<g class="lift B1">${line([sx + 14, sy, h - 4], [sx + 14, sy, sz], 'post')}${line([sx + sw - 14, sy, h - 4], [sx + sw - 14, sy, sz], 'post')}${slab(sx, sy, sz, sw, 9, 44, ['#f9a3cf', P, '#db4f94'])}${wall(sx, sy + 9, sz + 44, `<text x="${sw / 2}" y="33" text-anchor="middle" class="open">OPEN</text>`)}</g>`
      + `<g class="lift B2">${[0, 1, 2].map(i => coin(i)).join('')}${coin(3, 'c4')}${coin(4, 'c5')}</g>`);
  }
  const PART = { fs: [stack, 'Build the whole product', 'From your first page to a live product with accounts and a database.'], se: [tree, 'Think like an engineer', 'Choose the right structure, explain your code to others and get through an interview.'], bz: [shop, 'Open for business', 'Find customers, know your numbers, set a price, launch and run it.'] };
  const sum = l => l.reduce((a, s) => a + s.hours, 0);

  function stages() {
    return `<section class="stg" aria-labelledby="stgh"><div class="wrap stgt"><h2 id="stgh">${STAGES.length} stages from first page to first customer</h2><p>Three tracks, about ${sum(STAGES)} hours in all. Nothing is locked, so skip what you already know.</p></div>
    ${Object.entries(PART).map(([k, [draw, h, p]]) => { const l = STAGES.filter(s => s.track === k); return `<div class="strack ${k}"><div class="wrap"><div class="slist"><h3>${h}</h3><p>${p}</p><p class="shrs">${icon('clock')}${TRACKS[k][0]}: ${l.length} stages, about ${sum(l)} hours</p>
      <ol>${l.map((s, i) => { const n = stepsOf(s).find(x => !done(x.id)) || stepsOf(s)[0], d = built(s) === 1; return `<li><a href="#${n.id}" data-part="${i + 1}"><span>${icon(s.id)}</span><span><b>${esc(s.title)}</b><small>You build: ${esc(s.project.t)}</small></span><em>${d ? icon('check') + 'Done' : s.hours + ' h'}</em></a></li>`; }).join('')}</ol></div><figure class="iso">${draw()}</figure></div></div>`; }).join('')}</section>`;
  }
  return { top, stages };
})();

// The panel answers the cursor: cards drift, letters rise, and a stage lifts its own part of the picture.
{
  let wait = 0, last = null;
  const move = () => {
    wait = 0; const e = last, p = e.target.closest?.('.lpanel');
    if (!p) return;
    const b = p.getBoundingClientRect(); p.style.setProperty('--mx', ((e.clientX - b.left) / b.width - .5).toFixed(3)); p.style.setProperty('--my', ((e.clientY - b.top) / b.height - .5).toFixed(3));
    p.querySelectorAll('.w i').forEach(i => { const c = i.getBoundingClientRect(), f = Math.max(0, 1 - Math.hypot(e.clientX - c.left - c.width / 2, e.clientY - c.top - c.height / 2) / 110); i.style.setProperty('--f', f.toFixed(2)); });
  };
  if (matchMedia('(hover:hover)').matches) {
    document.addEventListener('pointermove', e => { if (calm() || !e.target.closest?.('.lpanel')) return; last = e; wait ||= requestAnimationFrame(move); }, { passive: true });
    document.addEventListener('pointerout', e => { const p = e.target.closest?.('.lpanel'); if (!p || p.contains(e.relatedTarget)) return; cancelAnimationFrame(wait); wait = 0; for (const k of ['--mx', '--my']) p.style.removeProperty(k); p.querySelectorAll('.w i').forEach(i => i.style.removeProperty('--f')); });
  }
  const light = (e, on) => { const a = e.target.closest?.('.slist a'), f = a?.closest('.strack').querySelector('.iso'); if (!f) return; if (on) f.dataset.on = a.dataset.part; else if (!a.contains(e.relatedTarget)) delete f.dataset.on; };
  for (const [k, on] of [['pointerover', 1], ['focusin', 1], ['pointerout', 0], ['focusout', 0]]) document.addEventListener(k, e => light(e, on));
  document.addEventListener('click', e => e.target.closest?.('.iso')?.classList.toggle('open')); // a tap does what hovering does
}
