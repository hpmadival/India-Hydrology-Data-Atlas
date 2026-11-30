/* India Hydrology Data Atlas — search, filters, cards and period timeline. */
{
const { $, $$, esc, copy, download, toCSV, svgWrap, watch, empty } = H;
const D = window.DATASETS, T = window.THEMES, NOW = new Date().getFullYear();
const ACC = { free: 'Free download', reg: 'Free after registration', req: 'On request or view only' };
let cat = 'all', wg = false;
const chips = [['all', 'All'], ...Object.entries(T).map(([k, v]) => [k, v[0]]), ['wg', 'Western Ghats']];
$('#cats').innerHTML = chips.map(([k, l]) => `<button data-k="${k}" aria-pressed="${k === 'all'}">${esc(l)}</button>`).join('');
$('#cats').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.k === 'wg') { wg = !wg; b.setAttribute('aria-pressed', wg) }
  else { cat = b.dataset.k; $$('#cats button').forEach(x => { if (x.dataset.k !== 'wg') x.setAttribute('aria-pressed', x.dataset.k === cat) }) }
  render();
};
$('#q').oninput = render; $('#sort').onchange = render; $('#acc').onchange = render;
function list() {
  const q = $('#q').value.trim().toLowerCase(), a = $('#acc').value, order = Object.keys(T);
  const L = D.filter(d => (cat === 'all' || d.c === cat) && (!wg || d.wg) && (a === 'all' || d.acc === a) && (!q || [d.n, d.d, d.res, d.per, d.cov, d.tip, d.strong, d.weak, T[d.c][0]].join(' ').toLowerCase().includes(q)));
  const s = $('#sort').value;
  L.sort(s === 'name' ? (x, y) => x.n.localeCompare(y.n) : s === 'start' ? (x, y) => (x.s ?? 9999) - (y.s ?? 9999) : s === 'res' ? (x, y) => (x.km ?? 1e9) - (y.km ?? 1e9) : (x, y) => order.indexOf(x.c) - order.indexOf(y.c));
  return L;
}
function render() {
  const L = list(); $('#count').textContent = L.length + ' of ' + D.length + ' datasets';
  $('#grid').innerHTML = L.length ? L.map(d => {
    const i = D.indexOf(d);
    return `<article class="card" style="--c:${T[d.c][1]}"><div class="cat">${esc(T[d.c][0])}${d.wg ? ' <span class="tag wgtag">Western Ghats</span>' : ''}</div><h3>${esc(d.n)}</h3><p>${esc(d.d)}</p>
    <dl class="facts"><dt>Resolution</dt><dd>${esc(d.res)}</dd><dt>Period</dt><dd>${esc(d.per)}</dd><dt>Coverage</dt><dd>${esc(d.cov)}</dd><dt>Format</dt><dd>${esc(d.fmt)}</dd><dt>Access</dt><dd>${esc(ACC[d.acc])}</dd></dl>
    <div class="use"><b>For a catchment study:</b> ${esc(d.tip)}</div>
    <details class="sl"><summary>Strengths and limitations</summary><p><b>Strengths.</b> ${esc(d.strong)}</p><p><b>Limitations.</b> ${esc(d.weak)}</p></details>
    <details><summary>Python</summary><pre><code>${esc(d.py)}</code></pre><button class="sm" data-copy="py" data-i="${i}">Copy code</button></details>
    ${d.gee ? `<details><summary>Google Earth Engine</summary><pre><code>${esc(d.gee)}</code></pre><button class="sm" data-copy="gee" data-i="${i}">Copy code</button></details>` : ''}
    <div class="cite">${esc(d.cite)}</div>
    <div class="links"><a class="btn sm" href="${esc(d.url)}" target="_blank" rel="noopener">Open source page</a><button class="sm" data-copy="cite" data-i="${i}">Copy reference</button></div></article>`;
  }).join('') : '<p class="status">No dataset matches. Try another word or clear a filter.</p>';
  drawTL(L);
}
$('#grid').onclick = e => { const b = e.target.closest('[data-copy]'); if (b) copy(D[+b.dataset.i][b.dataset.copy], $('#msg')) };
$('#copyAll').onclick = () => copy(list().map(d => d.cite).sort((a, b) => a.localeCompare(b)).join('\n\n'), $('#msg'));
$('#saveCSV').onclick = () => download('india hydrology datasets.csv', toCSV([['Dataset', 'Theme', 'Western Ghats', 'Resolution', 'Period', 'Coverage', 'Format', 'Access', 'Link', 'Reference'], ...list().map(d => [d.n, T[d.c][0], d.wg ? 'yes' : '', d.res, d.per, d.cov, d.fmt, ACC[d.acc], d.url, d.cite])]));
function drawTL(L) {
  const el = $('#tl'); if (!el.offsetParent) return; const S = L.filter(d => d.s).sort((a, b) => a.s - b.s); if (!S.length) { el.style.minHeight = '80px'; return empty(el, 'No time-series datasets in this selection.') }
  const W = el.clientWidth, sm = W < 560, lw = sm ? 130 : 230, rh = 24, m = { l: lw, r: 16, t: 8, b: 40 }, Hh = m.t + m.b + S.length * rh; el.style.minHeight = Hh + 'px';
  const x0 = 1900, x1 = NOW + 2, sx = v => m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r); let g = '';
  for (let y = 1900; y <= NOW; y += sm ? 40 : 20) { const x = sx(y).toFixed(1); g += `<line x1="${x}" x2="${x}" y1="${m.t}" y2="${Hh - m.b}" stroke="#e6ebee"/><text x="${x}" y="${Hh - m.b + 18}" text-anchor="middle">${y}</text>` }
  S.forEach((d, i) => { const y = m.t + i * rh; let nm = d.n.replace(/\s*\(.*?\)/g, ''); if (nm.length > (sm ? 16 : 32)) nm = nm.slice(0, sm ? 15 : 31) + '…'; g += `<text x="${m.l - 8}" y="${y + rh / 2 + 5}" text-anchor="end" font-size="13">${esc(nm)}</text><rect x="${sx(d.s).toFixed(1)}" y="${y + 5}" width="${Math.max(3, sx(Math.min(d.e, NOW) + 1) - sx(d.s)).toFixed(1)}" height="${rh - 10}" rx="3" fill="${T[d.c][1]}"/>` });
  g += `<text x="${(m.l + W - m.r) / 2}" y="${Hh - 6}" text-anchor="middle" font-weight="bold" font-size="15">Year</text>`;
  el.innerHTML = svgWrap(W, Hh, g);
}
watch($('#tl'), () => drawTL(list()));
render();
}
