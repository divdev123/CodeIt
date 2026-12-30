// Suggestions while you type in the code editor: tags, attributes, CSS, JavaScript and SQL.
// "|" marks where the cursor lands. Tab or a tap picks one. Escape hides the list.
const HINTS = (() => {
  const words = s => s.trim().split(/\s+/);
  const pair = (list, d) => words(list).map(t => [t, `<${t}>|</${t}>`, d]);
  const tags = [
    ['p', '<p>|</p>', 'paragraph'], ['a', '<a href="|"></a>', 'link'], ['h1', '<h1>|</h1>', 'main heading'], ['h2', '<h2>|</h2>', 'heading'], ['h3', '<h3>|</h3>', 'smaller heading'], ['h4', '<h4>|</h4>', 'heading'], ['h5', '<h5>|</h5>', 'heading'], ['h6', '<h6>|</h6>', 'heading'],
    ['div', '<div>|</div>', 'plain box'], ['span', '<span>|</span>', 'plain text part'], ['img', '<img src="|" alt="">', 'picture'], ['ul', '<ul>\n  <li>|</li>\n</ul>', 'bullet list'], ['ol', '<ol>\n  <li>|</li>\n</ol>', 'numbered list'], ['li', '<li>|</li>', 'list item'],
    ['article', '<article>|</article>', 'stands alone'], ['section', '<section>|</section>', 'part of a page'], ['header', '<header>|</header>', 'top of a page'], ['footer', '<footer>|</footer>', 'end of a page'], ['main', '<main>|</main>', 'main content'], ['nav', '<nav>|</nav>', 'menu links'], ['aside', '<aside>|</aside>', 'side content'],
    ['strong', '<strong>|</strong>', 'important'], ['em', '<em>|</em>', 'emphasis'], ['br', '<br>|', 'new line'], ['hr', '<hr>|', 'divider'], ['button', '<button type="button">|</button>', 'button'],
    ['form', '<form>|</form>', 'form'], ['label', '<label for="|"></label>', 'names a field'], ['input', '<input type="text" id="|">', 'field'], ['textarea', '<textarea id="|"></textarea>', 'long text field'], ['select', '<select id="|"></select>', 'choices'], ['option', '<option value="|"></option>', 'one choice'], ['fieldset', '<fieldset>|</fieldset>', 'group of fields'], ['legend', '<legend>|</legend>', 'names a group'],
    ['table', '<table>|</table>', 'table'], ...pair('thead tbody tr', 'table part'), ['th', '<th>|</th>', 'column heading'], ['td', '<td>|</td>', 'table cell'], ['caption', '<caption>|</caption>', 'table title'],
    ['style', '<style>\n  |\n</style>', 'CSS'], ['script', '<script>|</script>', 'JavaScript'], ['link', '<link rel="stylesheet" href="|">', 'CSS file'], ['meta', '<meta name="|" content="">', 'page facts'], ['title', '<title>|</title>', 'tab title'], ...pair('html head body', 'page part'),
    ['figure', '<figure>|</figure>', 'picture and caption'], ['figcaption', '<figcaption>|</figcaption>', 'picture caption'], ['video', '<video src="|" controls></video>', 'video'], ['audio', '<audio src="|" controls></audio>', 'sound'], ['details', '<details>\n  <summary>|</summary>\n</details>', 'opens and closes'], ['summary', '<summary>|</summary>', 'details title'],
    ...pair('blockquote code pre small mark dl dt dd', ''), ['time', '<time datetime="|"></time>', 'date or time'], ['iframe', '<iframe src="|" title=""></iframe>', 'another page']];
  const common = words('class id style title hidden');
  const own = { a: 'href target rel', img: 'src alt width height loading', input: 'type name placeholder value required min max pattern autocomplete checked disabled', label: 'for', button: 'type disabled', form: 'action method', textarea: 'name rows placeholder required', select: 'name required', option: 'value selected', link: 'rel href', meta: 'name content charset', script: 'src defer', video: 'src controls width', audio: 'src controls', iframe: 'src title', td: 'colspan rowspan', th: 'scope colspan', time: 'datetime', html: 'lang', ol: 'start' };
  const bare = new Set(words('hidden required checked disabled selected controls defer'));
  const attr = a => [a, bare.has(a) ? a + '|' : a + '="|"', ''];
  const attrValues = { type: 'text email password number checkbox radio date tel url search submit button', target: '_blank', rel: 'noopener stylesheet', loading: 'lazy', method: 'get post', scope: 'col row', autocomplete: 'email name tel off', lang: 'en en-GB' };
  const props = words('color background background-color margin margin-top margin-bottom margin-left margin-right margin-inline margin-block padding padding-top padding-bottom padding-left padding-right padding-inline padding-block border border-radius border-top border-bottom border-color width height max-width min-width max-height min-height display flex flex-direction flex-wrap flex-grow justify-content align-items align-self gap grid-template-columns grid-template-rows grid-column grid-row font-family font-size font-weight font-style line-height letter-spacing text-align text-decoration text-transform position top right bottom left inset z-index overflow opacity box-shadow box-sizing cursor transition transform animation object-fit list-style white-space outline visibility content aspect-ratio place-items');
  const values = { display: 'flex grid block inline-block inline none', 'flex-direction': 'row column row-reverse column-reverse', 'flex-wrap': 'wrap nowrap', 'justify-content': 'center space-between space-around flex-start flex-end', 'align-items': 'center stretch flex-start flex-end baseline', 'align-self': 'center stretch flex-start flex-end', 'place-items': 'center', position: 'relative absolute fixed sticky static', 'text-align': 'center left right justify', 'text-decoration': 'none underline', 'text-transform': 'uppercase lowercase capitalize none', 'font-weight': 'bold normal 400 600 700', 'font-style': 'italic normal', overflow: 'hidden auto scroll visible', 'box-sizing': 'border-box content-box', cursor: 'pointer default not-allowed', 'object-fit': 'cover contain fill', 'list-style': 'none disc decimal', 'white-space': 'nowrap normal pre', visibility: 'hidden visible', 'grid-template-columns': 'repeat() 1fr auto minmax()', margin: 'auto', width: '100% auto', color: 'black white red green blue', 'background-color': 'black white transparent' };
  const js = [...words('const let return true false null undefined async await break continue new this typeof throw default').map(w => [w, w + '|', '']), ['function', 'function |() {\n  \n}', 'make a function'], ['if', 'if (|) {\n  \n}', 'a choice'], ['else', 'else {\n  |\n}', 'otherwise'], ['for', 'for (const item of |) {\n  \n}', 'loop over a list'], ['while', 'while (|) {\n  \n}', 'loop while true'], ['switch', 'switch (|) {\n  \n}', 'many choices'], ['class', 'class | {\n  \n}', 'make a class'], ['constructor', 'constructor(|) {\n  \n}', 'sets up a class'], ['try', 'try {\n  |\n} catch (error) {\n  \n}', 'handle errors'],
    ...words('Math Number String Array Object JSON Map Set Promise Date Error').map(w => [w, w + '|', '']), ...words('parseInt parseFloat fetch isNaN').map(w => [w, w + '(|)', '']), ['console.log', 'console.log(|)', 'print']];
  const call = (list, d = '') => words(list).map(w => [w, w + '(|)', d]);
  const members = [['length', 'length|', 'how many'], ['map', 'map(|)', 'change each item'], ['filter', 'filter(|)', 'keep some'], ['reduce', 'reduce(|)', 'combine into one'], ['forEach', 'forEach(|)', 'do for each'], ['find', 'find(|)', 'first match'], ['includes', 'includes(|)', 'is it in there?'], ['push', 'push(|)', 'add to the end'], ['join', 'join(|)', 'list to text'], ['split', 'split(|)', 'text to list'], ['slice', 'slice(|)', 'copy a part'], ['sort', 'sort(|)', 'put in order'],
    ...call('some every findIndex indexOf concat flat flatMap reverse pop shift unshift splice toUpperCase toLowerCase trim replace replaceAll startsWith endsWith padStart repeat charAt toFixed toString get set has add delete then catch json'), ...words('size message').map(w => [w, w + '|', ''])];
  const of = { Math: [...call('max min round floor ceil random abs sqrt'), ['PI', 'PI|', '']], Object: call('keys values entries assign freeze fromEntries'), JSON: call('stringify parse'), Array: call('from isArray of'), Number: call('isInteger isNaN parseFloat isFinite'), Promise: call('all resolve reject race allSettled'), Date: call('now parse'), console: call('log error table') };
  const sql = [...words('SELECT FROM WHERE AND OR NOT AS ASC DESC LIMIT LIKE IN BETWEEN DISTINCT HAVING JOIN ON').map(w => [w, w + ' |', '']), ['IS NULL', 'IS NULL|', ''], ['ORDER BY', 'ORDER BY |', 'sort rows'], ['GROUP BY', 'GROUP BY |', 'one row for each'], ...call('COUNT SUM AVG MIN MAX', 'over many rows')];

  // What could come next at the end of `before`? Gives { typed, list } or nothing.
  function find(before, lang, given, all) {
    let m; const best = (typed, list, tight) => {
      const t = typed.toLowerCase(), seen = new Set(), out = [];
      for (const i of [...list.filter(i => i[0].startsWith(typed)), ...list.filter(i => i[0].toLowerCase().startsWith(t))]) if (!seen.has(i[0])) { seen.add(i[0]); out.push(i); }
      return out.length && !(out.length === 1 && out[0][0] === typed && !tight) ? { typed, list: out.slice(0, 7) } : null;
    };
    const cssPart = lang === 'css' || (lang === 'html' && before.lastIndexOf('<style') > before.lastIndexOf('</style') && /<style[^>]*>/.test(before.slice(before.lastIndexOf('<style'))) && !/<\/\w*$/.test(before));
    if (cssPart) {
      const css = before.slice(Math.max(before.lastIndexOf('<style'), 0)).replace(/^<style[^>]*>/, '').replace(/\/\*[\s\S]*?\*\//g, '');
      if (css.includes('/*') || css.lastIndexOf('{') <= css.lastIndexOf('}')) return null;
      const now = css.slice(Math.max(css.lastIndexOf('{'), css.lastIndexOf(';')) + 1);
      if ((m = now.match(/^\s*([\w-]+)\s*:\s*(?:[^;]*\s)?([\w-]*)$/))) return values[m[1]] ? best(m[2], words(values[m[1]]).map(v => [v, v.replace('()', '(|)') + (v.includes('(') ? '' : '|'), ''])) : null;
      return (m = now.match(/^\s*([a-z-]+)$/)) ? best(m[1], props.map(p => [p, p + ': |;', ''])) : null;
    }
    if (lang === 'html') {
      if (before.lastIndexOf('<!--') > before.lastIndexOf('-->')) return null;
      if (before.lastIndexOf('<script') > before.lastIndexOf('</script') && /<script[^>]*>/.test(before) && !/<\/\w*$/.test(before)) return find(before.slice(before.lastIndexOf('<script')).replace(/^<script[^>]*>/, ''), 'js', given, all);
      if ((m = before.match(/<\/([\w-]*)$/))) { // close whatever is still open
        const open = [], none = /^(img|br|hr|input|link|meta)$/;
        for (const t of before.slice(0, m.index).replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(\/?)([a-z][\w-]*)[^<>]*>/gi)) t[1] ? open.splice(Math.max(open.lastIndexOf(t[2]), 0), open.includes(t[2]) ? 99 : 0) : none.test(t[2]) || open.push(t[2]);
        const last = open.reverse().map(t => ['/' + t, `</${t}>|`, 'close it']); const r = best('/' + m[1], last, true);
        return r && { typed: m[0], list: r.list };
      }
      if ((m = before.match(/<([a-z][\w-]*|)$/i))) { const r = best(m[1], tags, true); return r && { typed: m[0], list: r.list, tag: true }; }
      if ((m = before.match(/<([a-z][\w-]*)((?:\s+[\w-]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)\s+([\w-]*)$/i))) {
        const has = new Set([...m[2].matchAll(/([\w-]+)(?:\s*=|\s|$)/g)].map(a => a[1]));
        return best(m[3], [...words(own[m[1].toLowerCase()] || ''), ...common].filter(a => !has.has(a)).map(attr));
      }
      if ((m = before.match(/<[a-z][^<>]*\s([\w-]+)=["']([\w-]*)$/i)) && attrValues[m[1]]) return best(m[2], words(attrValues[m[1]]).map(v => [v, v + '|', '']));
      return null;
    }
    // JavaScript and SQL: stay quiet inside text and comments
    const line = before.slice(before.lastIndexOf('\n') + 1), plain = line.replace(/\\./g, '').replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '');
    if (/["'`]/.test(plain) || (lang === 'js' ? /\/\// : /--/).test(plain) || before.lastIndexOf('/*') > before.lastIndexOf('*/')) return null;
    if (lang === 'js' && (m = before.match(/([\w$]+|[)\]"'`])\.([\w$]*)$/)) && !/^\d+$/.test(m[1])) return best(m[2], of[m[1]] || members);
    m = before.match(/(?:^|[^\w$.])([A-Za-z_$][\w$]*)$/); if (!m || m[1].length < 2) return null;
    if (lang === 'js' && /\b(?:const|let|var|function|class)\s+[\w$]*$/.test(before)) return null; // naming something new
    const known = new Set((lang === 'js' ? js : sql).map(i => i[0]));
    const mine = [...new Set([...given, ...(all.match(/[A-Za-z_$][\w$]{2,}/g) || [])])].filter(w => !known.has(w) && w !== m[1] && !known.has(w.toUpperCase())).map(w => [w, w + '|', 'in this task']);
    return best(m[1], lang === 'js' ? [...mine, ...js] : [...mine, ...sql]);
  }
  return { find };
})();

function suggester(ta, c, changed) {
  const box = document.createElement('ul'); box.id = 'hints'; box.hidden = true; box.setAttribute('role', 'listbox'); box.setAttribute('aria-label', 'Suggestions');
  ta.parentNode.append(box);
  for (const [k, v] of [['aria-autocomplete', 'list'], ['aria-controls', 'hints']]) ta.setAttribute(k, v);
  const given = [...new Set([...`${c.d} ${c.seed}`.matchAll(/~([^~]+)~/g)].flatMap(m => m[1].match(/[A-Za-z_$][\w$]{2,}/g) || []))];
  let now = null, at = 0, moved = false, wide = 0, ours = ''; // ours: closing characters that a pick added after the cursor
  const hide = () => { now = null; box.hidden = true; ta.removeAttribute('aria-activedescendant'); };
  const mark = () => { [...box.children].forEach((li, i) => li.setAttribute('aria-selected', i === at)); ta.setAttribute('aria-activedescendant', 'hint' + at); box.children[at].scrollIntoView({ block: 'nearest' }); };
  const place = before => {
    if (!wide) { const s = document.createElement('span'); s.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font:' + getComputedStyle(ta).font; s.textContent = 'x'.repeat(100); ta.parentNode.append(s); wide = s.getBoundingClientRect().width / 100; s.remove(); }
    const s = getComputedStyle(ta), lh = parseFloat(s.lineHeight), pad = parseFloat(s.paddingTop), lines = before.slice(0, before.length - now.typed.length).split('\n');
    let col = 0; for (const ch of lines.at(-1)) col += ch === '\t' ? 2 - col % 2 : 1;
    const y = pad + (lines.length - 1) * lh - ta.scrollTop, w = ta.parentNode.clientWidth, h = ta.parentNode.clientHeight, below = y + lh + 4;
    box.style.left = Math.max(6, Math.min(pad + col * wide - ta.scrollLeft - 10, w - box.offsetWidth - 6)) + 'px';
    box.style.top = (below + box.offsetHeight <= h || y < box.offsetHeight ? below : y - box.offsetHeight - 4) + 'px';
  };
  const show = () => {
    const p = ta.selectionStart; if (p !== ta.selectionEnd || /[\w$]/.test(ta.value[p] || '')) return hide();
    const before = ta.value.slice(0, p); now = HINTS.find(before, c.k, given, before.slice(0, before.search(/[\w$]*$/)) + ' ' + ta.value.slice(p));
    if (!now) return hide();
    at = 0; moved = false;
    box.innerHTML = now.list.map((i, n) => `<li role="option" id="hint${n}" data-n="${n}"><b>${esc(i[0])}</b>${i[2] ? `<span>${esc(i[2])}</span>` : ''}</li>`).join('');
    box.hidden = false; place(before); mark();
  };
  const pick = n => {
    const item = now.list[n], end = ta.selectionStart, start = end - now.typed.length, indent = ta.value.slice(0, start).split('\n').pop().match(/^\s*/)[0];
    let text = item[1].replace(/\n/g, '\n' + indent); const cur = text.indexOf('|'); text = text.replace('|', '');
    // don't double what already follows the cursor
    const after = ta.value.slice(end); let len = text.length; for (const tail of [';', '()']) if (text.endsWith(tail) && after.startsWith(tail)) len -= tail.length;
    hide(); ta.focus(); ta.setSelectionRange(start, end);
    // this way Ctrl+Z still undoes it
    let done = false; try { done = document.execCommand('insertText', false, text.slice(0, len)); } catch { /* old browser */ }
    if (!done) ta.setRangeText(text.slice(0, len), start, end, 'end');
    ta.setSelectionRange(start + Math.min(cur, len), start + Math.min(cur, len)); changed(); hide();
    ours += (text.slice(cur, len).match(/^["');>]+/) || [''])[0];
    if (/^[a-z-]+: \|;$/.test(item[1]) || /type="\|"$/.test(item[1])) show();
  };
  box.addEventListener('pointerdown', e => e.preventDefault()); // keep typing after a tap
  box.addEventListener('click', e => { const li = e.target.closest('li'); if (li && now) pick(+li.dataset.n); });
  ta.addEventListener('blur', hide); ta.addEventListener('scroll', hide); ta.addEventListener('pointerdown', () => { hide(); ours = ''; });
  return {
    typed: e => { if (!e || e.isComposing || /^(delete(?!ContentBackward)|insertFromPaste|history)/.test(e.inputType || '')) hide(); else show(); },
    // true when the list used the key
    key: e => {
      // typing a character that a pick already put there steps over it
      if (ours.includes(e.key) && e.key.length === 1 && !e.ctrlKey && !e.metaKey && ta.selectionStart === ta.selectionEnd && ta.value[ta.selectionStart] === e.key) { ours = ours.replace(e.key, ''); ta.selectionStart += 1; hide(); e.preventDefault(); return true; }
      if (/^(Enter|ArrowUp|ArrowDown)$/.test(e.key) && !now) ours = '';
      if (!now || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return false;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { at = (at + (e.key === 'ArrowDown' ? 1 : -1) + now.list.length) % now.list.length; moved = true; mark(); }
      else if ((e.key === 'Tab' && !e.shiftKey) || (e.key === 'Enter' && (moved || now.tag && now.typed.length > 1))) pick(at);
      else if (e.key === 'Escape') hide();
      else { if (/^(Arrow(Left|Right)|Home|End|Page)/.test(e.key)) hide(); return false; }
      e.preventDefault(); return true;
    }
  };
}
