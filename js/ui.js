/* ===== UI helpers ===== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inr = n => '₹' + Number(n || 0).toLocaleString('en-IN');
const fdate = d => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
const ftime = d => new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
const ago = d => { const s = (Date.now() - new Date(d)) / 1000; if (s < 3600) return Math.max(1, Math.round(s / 60)) + 'm ago'; if (s < 86400) return Math.round(s / 3600) + 'h ago'; return Math.round(s / 86400) + 'd ago'; };
const ic = (n, cls = '') => `<i data-lucide="${n}" class="${cls}"></i>`;
const initials = n => (n || '?').replace(/[^A-Za-z ]/g, '').trim().split(/\s+/).map(x => x[0]).slice(0, 2).join('').toUpperCase();
const avatar = (u, size = 32) => u && u.profile && u.profile.avatar ? `<img class="avatar" style="width:${size}px;height:${size}px" src="${u.profile.avatar}" alt="">` : `<div class="avatar" style="width:${size}px;height:${size}px">${initials(u && u.name)}</div>`;
const go = h => { location.hash = h; };

const STATUS = { active: 'b-green', success: 'b-green', approved: 'b-green', paid: 'b-green', resolved: 'b-green', published: 'b-green', converted: 'b-green',
  pending: 'b-yellow', processing: 'b-blue', open: 'b-blue', 'in progress': 'b-blue', draft: '', archived: '', registered: 'b-blue',
  failed: 'b-red', rejected: 'b-red', reversed: 'b-red', suspended: 'b-red', refunded: 'b-red', inactive: '', closed: '' };
const badge = s => `<span class="badge ${STATUS[String(s).toLowerCase()] || ''}">${esc(String(s).charAt(0).toUpperCase() + String(s).slice(1))}</span>`;

function toast(msg, type = 'ok') {
  let w = $('#toasts'); if (!w) { w = document.createElement('div'); w.id = 'toasts'; document.body.appendChild(w); }
  const t = document.createElement('div'); t.className = 'toast ' + type;
  t.innerHTML = ic(type === 'ok' ? 'check-circle-2' : 'alert-circle') + '<span>' + esc(msg) + '</span>';
  w.appendChild(t); icons();
  setTimeout(() => { t.style.transition = '.3s'; t.style.opacity = 0; t.style.transform = 'translateX(30px)'; setTimeout(() => t.remove(), 300); }, 2800);
}

function modal({ title, body, foot = '', lg = false, raw = false }) {
  closeModal();
  const bg = document.createElement('div'); bg.className = 'modal-bg'; bg.id = 'modal';
  bg.innerHTML = raw ? `<div class="modal ${lg ? 'lg' : ''}">${body}</div>` :
    `<div class="modal ${lg ? 'lg' : ''}"><div class="modal-h"><h3>${title}</h3><button class="icon-btn" data-close>${ic('x')}</button></div><div class="modal-b">${body}</div>${foot ? `<div class="modal-f">${foot}</div>` : ''}</div>`;
  bg.addEventListener('click', e => { if (e.target === bg || e.target.closest('[data-close]')) closeModal(); });
  document.body.appendChild(bg); icons(); return bg;
}
function closeModal() { const m = $('#modal'); if (m) m.remove(); }
function confirmBox(text, onYes, danger = false) {
  const m = modal({ title: 'Please confirm', body: `<p>${text}</p>`, foot: `<button class="btn btn-outline" data-close>Cancel</button><button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="yes">Confirm</button>` });
  $('#yes', m).onclick = () => { closeModal(); onYes(); };
}
function promptBox(title, label, onOk, placeholder = '') {
  const m = modal({ title, body: `<div class="field"><label>${label}</label><input class="input" id="pv" placeholder="${placeholder}"></div>`, foot: `<button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary" id="ok">Save</button>` });
  $('#pv', m).focus();
  $('#ok', m).onclick = () => { const v = $('#pv', m).value.trim(); if (!v) return $('#pv', m).classList.add('err'); closeModal(); onOk(v); };
}

function icons() { if (window.lucide) lucide.createIcons(); }

function table(cols, rows, empty = 'No records found') {
  if (!rows.length) return `<div class="table-wrap"><div class="empty">${ic('inbox')}<div style="margin-top:6px">${empty}</div></div></div>`;
  const plain = s => String(s || '').replace(/<[^>]+>/g, '');
  const body = rows.map(r => {
    const amt = r.findIndex((c, i) => i > 0 && /₹/.test(plain(c)) && !/<button/.test(c));
    const st = r.findIndex((c, i) => i > 0 && /class="badge/.test(c) && !/<button/.test(c));
    const act = r.findIndex(c => /<button|class="btn/.test(c));
    const sub = r.findIndex((c, i) => i > 0 && i !== amt && i !== st && i !== act);
    const role = i => i === 0 ? 'm-title' : i === amt ? 'm-amt' : i === st ? 'm-st' : i === act ? 'm-act' : i === sub ? 'm-sub' : 'm-x';
    return `<tr class="rec">${r.map((c, i) => `<td class="${role(i)}" data-label="${plain(cols[i])}"><span class="cv">${c}</span></td>`).join('')}<td class="m-chev">${ic('chevron-right')}</td></tr>`;
  }).join('');
  return `<div class="table-wrap"><table><thead><tr>${cols.map(c => `<th>${c}</th>`).join('')}<th class="m-chev"></th></tr></thead><tbody>${body}</tbody></table></div>`;
}
/* Phone: tap a record → detail bottom sheet */
document.addEventListener('click', e => {
  const tr = e.target.closest('tr.rec'); if (!tr || innerWidth > 620 || e.target.closest('button,a,input,select,label')) return;
  const tds = [...tr.children].filter(td => !td.classList.contains('m-chev'));
  const title = tds[0].querySelector('.cv').innerHTML, amt = tr.querySelector('.m-amt .cv'), st = tr.querySelector('.m-st .cv');
  const origBtns = [...tr.querySelectorAll('.m-act button, .m-act a')];
  const rows = tds.slice(1).filter(td => !td.classList.contains('m-act')).map(td => `<div class="sh-row"><span>${td.dataset.label}</span><div>${td.querySelector('.cv').innerHTML}</div></div>`).join('');
  const acts = origBtns.map((b, i) => b.tagName === 'A' ? b.outerHTML.replace('btn-sm', '') : `<button class="${b.className.replace('btn-sm', '')}" data-proxy="${i}">${b.innerHTML}</button>`).join('');
  const m = modal({ raw: true, body: `<div class="sheet"><div class="sh-grab"></div><button class="icon-btn sh-x" data-close>${ic('x')}</button>
    <div class="sh-head"><div class="sh-title">${title}</div>${amt ? `<div class="sh-amt">${amt.innerHTML}</div>` : ''}${st ? `<div>${st.innerHTML}</div>` : ''}</div>
    <div class="sh-body">${rows}</div>${acts ? `<div class="sh-acts">${acts}</div>` : ''}</div>` });
  $$('[data-proxy]', m).forEach(b => b.onclick = () => { const o = origBtns[+b.dataset.proxy]; closeModal(); setTimeout(() => o.click(), 60); });
  $$('.sh-acts a', m).forEach(a => a.addEventListener('click', () => closeModal()));
});


function stat(label, value, icon, sub = '', hl = false) {
  return `<div class="stat ${hl ? 'hl' : ''}"><div class="lbl">${label}<span class="ico">${ic(icon)}</span></div><div class="val" data-count="${typeof value === 'number' ? value : ''}">${typeof value === 'number' ? '0' : value}</div>${sub ? `<div class="sub">${sub}</div>` : ''}</div>`;
}
/* animated counters: data-count holds raw number; prefix ₹ if data-cur */
function animateCounters(root = document) {
  $$('[data-count]', root).forEach(el => {
    const raw = el.dataset.count; if (raw === '') return;
    const end = +raw, cur = el.dataset.cur !== undefined || el.closest('.stat')?.dataset.money !== undefined;
    const t0 = performance.now(), D = 900;
    const step = t => { const p = Math.min(1, (t - t0) / D), v = Math.round(end * (1 - Math.pow(1 - p, 3))); el.textContent = cur ? inr(v) : v.toLocaleString('en-IN'); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
const money = (label, v, icon, sub, hl) => stat(label, v, icon, sub, hl).replace('class="val"', 'class="val" data-cur');

/* ===== SVG charts ===== */
function barChart(labels, values, color = '#10B981') {
  const W = 600, H = 220, P = 28, max = Math.max(...values, 1) * 1.15, bw = (W - P * 2) / values.length;
  let g = '';
  for (let i = 0; i <= 4; i++) { const y = P + (H - P * 2) * i / 4; g += `<line x1="${P}" x2="${W - 8}" y1="${y}" y2="${y}" style="stroke:var(--border)"/>`; }
  const bars = values.map((v, i) => { const h = (H - P * 2) * v / max, x = P + i * bw + bw * .22, y = H - P - h;
    return `<rect class="bar grow" style="animation-delay:${i * 40}ms;transform-box:fill-box" x="${x}" y="${y}" width="${bw * .56}" height="${h}" rx="4" fill="${color}"><title>${labels[i]}: ${v.toLocaleString('en-IN')}</title></rect><text x="${x + bw * .28}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#9CA3AF">${labels[i]}</text>`; }).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${g}${bars}</svg>`;
}
function lineChart(labels, values, color = '#10B981') {
  const W = 600, H = 220, P = 28, max = Math.max(...values, 1) * 1.15, step = (W - P * 2) / (values.length - 1);
  const pts = values.map((v, i) => [P + i * step, H - P - (H - P * 2) * v / max]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  let g = ''; for (let i = 0; i <= 4; i++) { const y = P + (H - P * 2) * i / 4; g += `<line x1="${P}" x2="${W - 8}" y1="${y}" y2="${y}" style="stroke:var(--border)"/>`; }
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="lg${color.slice(1)}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".18"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>${g}
  <path d="${d} L ${pts[pts.length - 1][0]} ${H - P} L ${P} ${H - P} Z" fill="url(#lg${color.slice(1)})" style="animation:fadeIn 1s both"/>
  <path class="draw" d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
  ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" style="fill:var(--card)" stroke="${color}" stroke-width="2"><title>${labels[i]}: ${values[i].toLocaleString('en-IN')}</title></circle><text x="${p[0]}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#9CA3AF">${labels[i]}</text>`).join('')}</svg>`;
}
function donut(parts) {
  const total = parts.reduce((a, p) => a + p.v, 0) || 1; let acc = 0; const R = 54, C = 2 * Math.PI * R;
  const arcs = parts.map(p => { const len = C * p.v / total, s = `<circle r="${R}" cx="70" cy="70" fill="none" stroke="${p.c}" stroke-width="18" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-acc}" transform="rotate(-90 70 70)"/>`; acc += len; return s; }).join('');
  return `<div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap"><svg width="140" height="140" style="animation:pop .6s both">${arcs}<text x="70" y="68" text-anchor="middle" font-size="20" font-weight="700" style="fill:var(--text)">${total}</text><text x="70" y="86" text-anchor="middle" font-size="11" fill="#6B7280">total</text></svg>
  <div style="display:flex;flex-direction:column;gap:8px">${parts.map(p => `<div style="display:flex;align-items:center;gap:8px;font-size:13px"><span style="width:10px;height:10px;border-radius:3px;background:${p.c}"></span>${p.l}<b style="margin-left:6px">${p.v}</b></div>`).join('')}</div></div>`;
}
const monthKeys = (n = 6) => Array.from({ length: n }, (_, i) => { const d = new Date(); d.setMonth(d.getMonth() - (n - 1 - i)); return { k: d.getFullYear() + '-' + d.getMonth(), l: d.toLocaleString('en', { month: 'short' }) }; });
const byMonth = (items, val = () => 1, n = 6) => { const ks = monthKeys(n); return { labels: ks.map(k => k.l), values: ks.map(k => items.filter(x => { const d = new Date(x.date || x.created); return d.getFullYear() + '-' + d.getMonth() === k.k; }).reduce((a, x) => a + val(x), 0)) }; };

function csv(name, rows) {
  const s = rows.map(r => r.map(c => '"' + String(c ?? '').replace(/"/g, '""') + '"').join(',')).join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([s], { type: 'text/csv' })); a.download = name + '.csv'; a.click();
  toast('CSV exported');
}
function copy(text) { (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => toast('Copied to clipboard')).catch(() => { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); toast('Copied to clipboard'); }); }
function formData(form) { return Object.fromEntries(new FormData(form).entries()); }
function fieldErr(form, name, msg) { const i = form.querySelector(`[name="${name}"]`); if (!i) return; i.classList.add('err'); let m = i.closest('.field').querySelector('.err-msg'); if (!m) { m = document.createElement('div'); m.className = 'err-msg'; i.closest('.field').appendChild(m); } m.textContent = msg; }
function clearErr(form) { $$('.err', form).forEach(e => e.classList.remove('err')); $$('.err-msg', form).forEach(e => e.remove()); }

/* ===== Theme (light / dark) ===== */
const Theme = {
  get() { return localStorage.getItem('gp_theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); },
  apply(t) { document.documentElement.setAttribute('data-theme', t); const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#0B1120' : '#10B981'; },
  toggle() { const t = this.get() === 'dark' ? 'light' : 'dark'; localStorage.setItem('gp_theme', t); this.apply(t); $$('.theme-btn').forEach(b => { b.innerHTML = ic(t === 'dark' ? 'sun' : 'moon'); }); icons(); },
  btn() { return `<button class="theme-btn" data-theme-toggle aria-label="Toggle dark mode" title="Light / dark mode">${ic(this.get() === 'dark' ? 'sun' : 'moon')}</button>`; },
};
Theme.apply(Theme.get());
document.addEventListener('click', e => { if (e.target.closest('[data-theme-toggle]')) Theme.toggle(); });
