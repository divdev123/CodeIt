// Icons and the dashboard picture: a product that gets built as stages are finished.
const ICON = {
  fs1: '<path d="M8 7 3 12l5 5M16 7l5 5-5 5"/>', fs2: '<path d="M3 4h18v16H3zM3 9h18M10 9v11"/>', fs3: '<path d="M13 2 5 14h6l-1 8 9-13h-7z"/>',
  fs4: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v10M18 10c0 5-12 2-12 7"/>',
  fs5: '<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
  fs6: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M12 7.5h5M12 16.5h5"/>',
  fs7: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.300 8-3v-13M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3"/>',
  fs8: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4M12 15v2"/>',
  se1: '<circle cx="12" cy="4.500" r="2.500"/><circle cx="5" cy="18.500" r="2.500"/><circle cx="19" cy="18.500" r="2.500"/><path d="M11 7 6 16M13 7l5 9"/>',
  se2: '<circle cx="5" cy="19" r="2"/><path d="M7 19h8a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h6M15 1l3 2-3 2"/>', se3: '<path d="m12 3 9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5"/>',
  se4: '<path d="M12 2 4 5v6c0 5 3.400 9 8 11 4.600-2 8-6 8-11V5zM8.500 12l2.500 2.500 4.500-5"/>', se5: '<path d="M7 19a5 5 0 0 1-.5-10A6 6 0 0 1 18 8.500 5.200 5.200 0 0 1 17.500 19z"/>',
  bz1: '<circle cx="12" cy="7.500" r="4"/><path d="M4 21c0-4.500 3.600-7 8-7s8 2.500 8 7"/>', bz2: '<path d="M3 21h18M6 21v-7M12 21V9M18 21V4"/>', bz3: '<path d="M3 3h9l9 9-9 9-9-9zM7.500 7.500h.01"/>',
  bz4: '<path d="M3 10v5h4l9 5V5l-9 5zM19.500 9.500c1.500 1.500 1.500 4.500 0 6"/>', bz5: '<path d="M4 10v11h16V10M2.500 9 5 3h14l2.500 6zM10 21v-6h4v6"/>',
  dashboard: '<path d="M3 11 12 3l9 8M5.500 9.500V21h13V9.500"/>', curriculum: '<path d="M9 4 3 6.500V20l6-2.500 6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20"/>', projects: '<path d="m12 2.500 9 5v9l-9 5-9-5v-9zM3 7.500l9 5 9-5M12 12.500v9"/>',
  trivia: '<circle cx="12" cy="12" r="9.500"/><path d="M9 9.500a3 3 0 1 1 4.500 2.600c-1 .6-1.500 1.200-1.500 2.400M12 17.500h.01"/>', library: '<path d="M12 6C10 4 7 3.500 3 4v14.500c4-.5 7 0 9 2 2-2 5-2.500 9-2V4c-4-.5-7 0-9 2zM12 6v14.500"/>',
  flame: '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-2 1-3.500 2-4.500 0 2 1 3 2 3 1.500-3 0-6 2-10.500z"/>', star: '<path d="m12 2.500 2.900 6.200 6.600.8-4.900 4.600 1.300 6.700L12 17.500l-5.900 3.300 1.300-6.700L2.500 9.500l6.600-.8z"/>',
  sun: '<circle cx="12" cy="12" r="4.500"/><path d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2.100 2.100M17.300 17.300l2.100 2.100M19.400 4.600l-2.100 2.100M6.700 17.300l-2.100 2.100"/>', moon: '<path d="M20.500 14.500A9 9 0 1 1 9.500 3.500a7.200 7.200 0 0 0 11 11z"/>',
  clock: '<circle cx="12" cy="12" r="9.500"/><path d="M12 6.500V12l3.500 2.500"/>', check: '<path d="m4 12.500 5.500 5.500L20 6.500"/>', flag: '<path d="M5 22V3h14l-3.500 5L19 13H5"/>'
};
const KICON = { l: 'library', c: 'fs1', q: 'trivia', p: 'projects' };
const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

// Shape classes: a = track colour, w = white, y = yellow, k = dark, ln = line
const PARTS = {
  se5: '<path class="a" d="M290 62a22 22 0 0 1 2-44 34 34 0 0 1 64-5 26 26 0 0 1 32 26 20 20 0 0 1-8 23z"/><path class="ln w" d="M318 40h44M318 50h28"/>',
  fs1: '<rect class="w" x="175" y="122" width="150" height="18" rx="5"/><rect class="w" x="175" y="150" width="136" height="8" rx="4"/><rect class="w" x="175" y="165" width="104" height="8" rx="4"/>',
  fs2: '<rect class="a" x="350" y="118" width="158" height="96" rx="10"/><circle class="y" cx="470" cy="146" r="14"/><path class="k" d="M350 200l42-46 34 34 24-20 58 40a10 10 0 0 1-10 6H360a10 10 0 0 1-10-10z"/>',
  fs3: '<rect class="y" x="175" y="184" width="98" height="30" rx="15"/><path class="w" d="M252 200l4 30 8-8 7 13 7-4-7-13 11-2z"/>',
  fs5: [175, 292, 409].map((x, i) => `<rect class="${i === 1 ? 'a' : 'w'}" x="${x}" y="244" width="99" height="112" rx="10"/><circle class="k" cx="${x + 24}" cy="270" r="11"/><rect class="k" x="${x + 13}" y="296" width="72" height="8" rx="4"/><rect class="k" x="${x + 13}" y="312" width="50" height="8" rx="4"/>`).join(''),
  fs8: '<rect class="w" x="216" y="77" width="196" height="19" rx="9"/><path class="ln k" d="M227 86v-2a3 3 0 0 1 6 0v2"/><rect class="k" x="225" y="86" width="10" height="7" rx="1"/><rect class="a" x="424" y="77" width="84" height="19" rx="9"/><path class="ln k" d="M447 87l5 4 9-9M470 86h22"/>',
  fs4: '<path class="ln a" d="M58 118v128M58 150c0 26 46 10 46 40s-46 16-46 40"/><circle class="w" cx="58" cy="118" r="11"/><circle class="y" cx="104" cy="186" r="11"/><circle class="w" cx="58" cy="246" r="11"/>',
  fs6: [296, 328, 360].map((y, i) => `<rect class="${i === 1 ? 'w' : 'a'}" x="28" y="${y}" width="98" height="27" rx="6"/><circle class="k" cx="44" cy="${y + 13.5}" r="4"/><rect class="k" x="62" y="${y + 10}" width="50" height="7" rx="3"/>`).join(''),
  fs7: '<path class="a" d="M150 424v44c0 9 20 16 45 16s45-7 45-16v-44z"/><ellipse class="w" cx="195" cy="424" rx="45" ry="14"/><path class="ln k" d="M150 448c0 9 20 15 45 15s45-6 45-15"/>',
  se1: '<path class="ln a" d="M606 74l-26 44M606 74l26 44M580 118l-14 34M580 118l14 34"/><circle class="w" cx="606" cy="72" r="13"/><circle class="a" cx="580" cy="118" r="11"/><circle class="y" cx="632" cy="118" r="11"/><circle class="a" cx="566" cy="154" r="9"/><circle class="a" cx="594" cy="154" r="9"/>',
  se2: [...Array(12)].map((_, i) => `<rect class="${[0, 1, 5, 9, 10, 11].includes(i) ? (i === 11 ? 'y' : 'a') : 'w'}" x="${558 + i % 4 * 24}" y="${184 + Math.floor(i / 4) * 24}" width="20" height="20" rx="4"/>`).join(''),
  se3: '<path class="w" d="M606 322l48 22-48 22-48-22z"/><path class="a" d="M606 302l48 22-48 22-48-22z"/><path class="y" d="M606 282l48 22-48 22-48-22z"/>',
  se4: '<path class="a" d="M606 384l32 11v24c0 22-14 38-32 46-18-8-32-24-32-46v-24z" transform="translate(0 -4) scale(1 .98)"/><path class="ln w" d="M592 418l10 11 19-22"/>',
  bz1: '<circle class="w" cx="284" cy="430" r="13"/><path class="a" d="M260 484c0-24 10-34 24-34s24 10 24 34z"/><circle class="w" cx="322" cy="438" r="10"/><path class="y" d="M308 484c0-20 5-31 15-31s19 11 19 31z"/>',
  bz2: '<rect class="a" x="360" y="462" width="15" height="22" rx="3"/><rect class="w" x="381" y="446" width="15" height="38" rx="3"/><rect class="y" x="402" y="424" width="15" height="60" rx="3"/>',
  bz3: '<path class="a" d="M436 418h32l32 32-34 34-30-32z"/><circle class="k" cx="450" cy="432" r="5"/><path class="ln w" d="M460 455l12-12"/>',
  bz4: '<path class="w" d="M512 444h16l28-20v56l-28-18h-16z" transform="translate(-4 2)"/><path class="y" d="M516 466h12l4 20h-12z"/><path class="ln a" d="M560 440c8 8 8 20 0 28"/>',
  bz5: '<rect class="w" x="592" y="488" width="0" height="0"/><path class="w" d="M30 440h84v44H30z"/><path class="a" d="M22 438l12-24h76l12 24a10 10 0 0 1-20 4 10 10 0 0 1-20 0 10 10 0 0 1-20 0 10 10 0 0 1-20 0 10 10 0 0 1-20-4z"/><rect class="k" x="78" y="454" width="22" height="30" rx="2"/><rect class="y" x="42" y="454" width="26" height="17" rx="2"/>'
};
// state(stageId) -> [share finished 0..1, is it the current stage]
const scene = (stages, state, fresh) => `<svg class="scene" viewBox="0 0 680 510" role="group" aria-label="Your product. Each finished stage builds one part.">
  <path class="floor" d="M6 485h668"/><path class="wire" d="M126 342h24M78 388v26M195 408v-18"/>
  <rect class="win" x="150" y="68" width="384" height="320" rx="16"/><path class="wire" d="M150 104h384"/><g class="dots"><circle cx="170" cy="86" r="5"/><circle cx="185" cy="86" r="5"/><circle cx="200" cy="86" r="5"/></g>
  ${stages.map((s, i) => { const [f, now] = state(s); return `<a href="#${s.id}-l1" class="pc ${s.track}${f === 1 ? ' done' : ''}${now ? ' now' : ''}${fresh === s.id ? ' fresh' : ''}" style="--f:${f.toFixed(2)};--i:${i}" aria-label="${s.title}, ${Math.round(f * 100)}% built"><title>${s.title}: ${Math.round(f * 100)}% built</title>${PARTS[s.id]}</a>`; }).join('')}</svg>`;
