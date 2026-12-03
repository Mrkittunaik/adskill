/* ===== KYC (member + admin), confetti blast, built-in icons, plan tiers ===== */

/* ---------- Built-in icons: critical icons render even if the icon CDN is slow/blocked ---------- */
const INLINE_ICONS = {
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'arrow-left': '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  copy: '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  'panel-left-open': '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  'trash-2': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
};
ic = (n, cls = '') => INLINE_ICONS[n] ? `<svg class="lucide lucide-${n} ${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${INLINE_ICONS[n]}</svg>` : `<i data-lucide="${n}" class="${cls}"></i>`;

/* ---------- Confetti blast ---------- */
function blast(opts = {}) {
  const cv = document.createElement('canvas'); cv.className = 'blast'; document.body.appendChild(cv);
  const ctx = cv.getContext('2d'), dpr = devicePixelRatio || 1, W = innerWidth, H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
  const colors = ['#10B981', '#34D399', '#2563EB', '#F59E0B', '#EC4899', '#8B5CF6', '#FACC15'], P = [];
  const burst = (x, y, n, spread) => { for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * spread, v = 7 + Math.random() * 9;
    P.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 4 + Math.random() * 5, c: colors[i % colors.length], rot: Math.random() * 6, vr: (Math.random() - .5) * .4, shape: Math.random() < .3 ? 'c' : 'r', life: 0 }); } };
  burst(W / 2, H * .55, 140, Math.PI * 1.4); setTimeout(() => { burst(W * .15, H, 60, .9); burst(W * .85, H, 60, .9); }, 180);
  if (navigator.vibrate) try { navigator.vibrate([20, 40, 30]); } catch (e) { }
  const t0 = performance.now();
  (function tick(t) { ctx.clearRect(0, 0, W, H);
    P.forEach(p => { p.vy += .28; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
      ctx.save(); ctx.globalAlpha = Math.max(0, 1 - p.life / 160); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c;
      if (p.shape === 'c') { ctx.beginPath(); ctx.arc(0, 0, p.r / 2, 0, 7); ctx.fill(); } else ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore(); });
    if (t - t0 < 3200) requestAnimationFrame(tick); else cv.remove(); })(t0);
}

/* ---------- Plan tiers: each plan has its own button + accent ---------- */
const _priceCards = priceCards;
priceCards = function (list) {
  const order = [...list].sort((a, b) => a.price - b.price).map(p => p.id);
  return _priceCards(list).replace(/<div class="price-card ([^"]*)"([^>]*)>([\s\S]*?)data-buy="(\w+)"/g, (m, cls, rest, inner, id) => {
    const t = Math.min(5, order.indexOf(id) + 1);
    return `<div class="price-card tier${t} ${cls}"${rest}>${inner.replace(/class="btn (btn-primary|btn-outline) btn-block"/, `class="btn btn-tier${t} btn-block"`)}data-buy="${id}"`;
  }).replace(/>Buy now</g, `>${ic('shopping-bag')}Buy now<`);
};

/* ---------- KYC data ---------- */
const KYC_STATUS = { none: ['Not started', ''], pending: ['Under review', 'b-yellow'], approved: ['Verified', 'b-green'], rejected: ['Rejected', 'b-red'] };
STATUS['under review'] = 'b-yellow'; STATUS.verified = 'b-green'; STATUS['not started'] = '';
(function seedKyc() { let ch = false;
  DB.d.users.forEach((u, i) => { if (u.kyc) return; ch = true;
    u.kyc = u.id === 'u1' ? { status: 'approved', name: u.name, pan: 'ABCPK1234F', dob: '1999-06-14', aadhaar: 'XXXX XXXX 4321', docType: 'Aadhaar', submitted: u.created, reviewedBy: 'Kittu (Super Admin)' }
      : i % 4 === 1 ? { status: 'pending', name: u.name, pan: 'BXQPS' + (4000 + i) + 'K', dob: '2000-01-0' + (i % 9 + 1), aadhaar: 'XXXX XXXX ' + (5000 + i * 7), docType: 'Aadhaar', submitted: new Date(Date.now() - i * 864e5).toISOString() }
      : i % 4 === 3 ? { status: 'rejected', name: u.name, pan: 'CQRPM' + (6000 + i) + 'L', dob: '1998-03-12', aadhaar: 'XXXX XXXX ' + (7000 + i), docType: 'Driving licence', submitted: u.created, reason: 'Document photo is blurry' } : { status: 'none' }; });
  if (ch) DB.save(); })();
const kycOf = u => u.kyc || (u.kyc = { status: 'none' });
const kycBadge = u => { const [l, c] = KYC_STATUS[kycOf(u).status]; return `<span class="badge ${c}">${l}</span>`; };

/* compress an uploaded image to a small JPEG data URL */
function readImg(file, max = 900) {
  return new Promise((res, rej) => { if (!file) return res(null); if (!/^image\//.test(file.type)) return rej('Please upload an image (JPG or PNG)'); if (file.size > 8e6) return rej('Image must be under 8 MB');
    const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const s = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * s; c.height = im.height * s; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .72)); }; im.onerror = () => rej('Could not read image'); im.src = r.result; }; r.readAsDataURL(file); });
}

/* ---------- Member KYC page ---------- */
USER_NAV.splice(2, 0, ['kyc', 'KYC Verification', 'badge-check']);
U.kyc = function (u) {
  const k = kycOf(u), st = k.status;
  const steps = [['user', 'Personal & PAN'], ['id-card', 'ID document'], ['scan-face', 'Selfie'], ['badge-check', 'Verified']];
  const reached = { none: 0, rejected: 0, pending: 3, approved: 4 }[st];
  const head = `<div class="ph"><div><h1>KYC Verification</h1><p>Required by Indian regulations before you can withdraw earnings.</p></div><div class="acts">${kycBadge(u)}</div></div>
  <div class="kyc-steps">${steps.map(([i, t], n) => `<div class="ks ${n < reached ? 'done' : n === reached ? 'now' : ''}"><span>${n < reached ? ic('check') : ic(i)}</span><b>${t}</b></div>`).join('<i class="ks-line"></i>')}</div>`;
  if (st === 'approved') return head + `<div class="kyc-hero ok"><div class="kh-ic">${ic('shield-check')}</div><div><h2>You're verified</h2><p>Your identity was verified${k.reviewedBy ? ' by our team' : ''}. Withdrawals are unlocked.</p></div><a href="#/app/withdrawals" class="btn btn-white btn-pill">Withdraw now ${ic('arrow-right')}</a></div>
    <div class="card"><div class="card-h"><h3>Verified details</h3></div><dl class="kv"><dt>Name (as per PAN)</dt><dd>${esc(k.name)}</dd><dt>PAN</dt><dd>${esc(k.pan.slice(0, 2) + 'XXXXX' + k.pan.slice(7))}</dd><dt>Date of birth</dt><dd>${fdate(k.dob)}</dd><dt>ID document</dt><dd>${esc(k.docType)} · ${esc(k.aadhaar || '')}</dd><dt>Submitted</dt><dd>${fdate(k.submitted)}</dd></dl></div>`;
  if (st === 'pending') return head + `<div class="kyc-hero wait"><div class="kh-ic">${ic('hourglass')}</div><div><h2>Verification in progress</h2><p>Submitted ${ago(k.submitted)}. Our team usually reviews KYC within 24 hours. We'll notify you.</p></div></div>
    <div class="card"><div class="card-h"><h3>Submitted details</h3></div><dl class="kv"><dt>Name</dt><dd>${esc(k.name)}</dd><dt>PAN</dt><dd>${esc(k.pan)}</dd><dt>ID document</dt><dd>${esc(k.docType)}</dd></dl></div>`;
  return head + (st === 'rejected' ? `<div class="notice" style="margin-bottom:14px;background:#FEF2F2;border-color:#FECACA;color:#991B1B">${ic('x-circle')}<span><b>KYC rejected:</b> ${esc(k.reason || 'Please resubmit')}. Fix the issue and submit again.</span></div>` : '') + `
  <form class="kyc-form" id="kycForm" novalidate>
    <div class="card"><div class="card-h"><h3><span class="sn">1</span>Personal & PAN details</h3></div>
      <div class="grid2"><div class="field"><label>Full name (exactly as on PAN)</label><input class="input" name="name" value="${esc(k.name || u.name)}"></div><div class="field"><label>Date of birth</label><input class="input" type="date" name="dob" value="${esc(k.dob || u.profile.dob || '')}"></div></div>
      <div class="grid2"><div class="field"><label>PAN number</label><input class="input" name="pan" maxlength="10" placeholder="ABCDE1234F" style="text-transform:uppercase;letter-spacing:.08em" value="${esc(k.pan || '')}"></div>
      <div class="field"><label>Aadhaar number</label><input class="input" name="aadhaar" maxlength="14" inputmode="numeric" placeholder="1234 5678 9012"><span class="muted small">Only the last 4 digits are stored.</span></div></div></div>
    <div class="card"><div class="card-h"><h3><span class="sn">2</span>Upload ID document</h3></div>
      <div class="field"><label>Document type</label><div class="seg">${['Aadhaar', 'PAN card', 'Driving licence', 'Passport'].map((d, i) => `<label class="seg-o"><input type="radio" name="docType" value="${d}" ${i ? '' : 'checked'}><span>${d}</span></label>`).join('')}</div></div>
      <div class="grid2">${[['front', 'Front side'], ['back', 'Back side']].map(([k2, l]) => `<label class="drop" data-drop="${k2}"><input type="file" accept="image/*" name="${k2}" hidden><span class="drop-ph">${ic('upload')}<b>${l}</b><small>JPG or PNG · tap to upload</small></span><img alt=""></label>`).join('')}</div></div>
    <div class="card"><div class="card-h"><h3><span class="sn">3</span>Selfie</h3></div>
      <label class="drop selfie" data-drop="selfie"><input type="file" accept="image/*" capture="user" name="selfie" hidden><span class="drop-ph">${ic('camera')}<b>Take a selfie</b><small>Face clearly visible, no sunglasses</small></span><img alt=""></label>
      <label class="check" style="margin-top:14px"><input type="checkbox" name="consent">I confirm these details are mine and consent to identity verification.</label></div>
    <button class="btn btn-primary btn-lg btn-block">${ic('shield-check')}Submit for verification</button>
  </form>`;
};
function bindKyc(u) {
  const f = $('#kycForm'); if (!f) return; const files = {};
  $$('[data-drop]', f).forEach(d => { const inp = $('input', d); inp.onchange = async () => { try { const url = await readImg(inp.files[0]); files[d.dataset.drop] = url; $('img', d).src = url; d.classList.add('has'); } catch (er) { toast(er, 'bad'); } }; });
  f.aadhaar.oninput = () => { const v = f.aadhaar.value.replace(/\D/g, '').slice(0, 12); f.aadhaar.value = v.replace(/(\d{4})(?=\d)/g, '$1 '); };
  f.onsubmit = e => { e.preventDefault(); clearErr(f); const v = formData(f), pan = v.pan.trim().toUpperCase(), aad = v.aadhaar.replace(/\s/g, '');
    if (v.name.trim().length < 3) return fieldErr(f, 'name', 'Enter your name as on PAN');
    if (!v.dob) return fieldErr(f, 'dob', 'Enter your date of birth'); if ((Date.now() - new Date(v.dob)) / 3.156e10 < 18) return fieldErr(f, 'dob', 'You must be 18 or older');
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) return fieldErr(f, 'pan', 'Invalid PAN (format ABCDE1234F)');
    if (!/^[2-9]\d{11}$/.test(aad)) return fieldErr(f, 'aadhaar', 'Enter a valid 12-digit Aadhaar number');
    if (!files.front) return toast('Upload the front of your ID document', 'bad'); if (!files.selfie) return toast('Add a selfie to continue', 'bad'); if (!v.consent) return toast('Please tick the consent box', 'bad');
    u.kyc = { status: 'pending', name: v.name.trim(), dob: v.dob, pan, aadhaar: 'XXXX XXXX ' + aad.slice(-4), docType: v.docType, front: files.front, back: files.back || null, selfie: files.selfie, submitted: new Date().toISOString() };
    Biz.notify(u.id, 'KYC submitted', 'Your documents are under review.', 'badge-check');
    try { DB.save(); } catch (er) { } toast('KYC submitted for review'); scrollTo(0, 0); render(); };
}
/* withdrawals: require approved KYC */
const _wdPage = U.withdrawals;
U.withdrawals = u => { const h = _wdPage(u), st = kycOf(u).status; if (st === 'approved') return h;
  return h.replace('<div class="wd-hero">', `<a href="#/app/kyc" class="kyc-gate">${ic('shield-alert')}<div><b>${st === 'pending' ? 'KYC under review' : 'Complete KYC to withdraw'}</b><span>${st === 'pending' ? 'Withdrawals unlock once your KYC is approved.' : 'Verify PAN & ID once — takes about 2 minutes.'}</span></div>${st === 'pending' ? '' : `<span class="btn btn-dark btn-sm btn-pill">Verify now</span>`}</a><div class="wd-hero">`)
    .replace(/<button class="btn btn-primary btn-block btn-lg"[^>]*>/, '<button class="btn btn-primary btn-block btn-lg" disabled>'); };

/* ---------- Admin KYC review ---------- */
ADMIN_NAV.splice(2, 0, ['kyc', 'KYC Review', 'id-card']);
['Super Admin', 'Admin', 'Finance Manager', 'Support Manager'].forEach(r => PERMS[r] && PERMS[r].push('kyc'));
A.kyc = function (a, x, q) {
  const st = q.status || 'pending', all = DB.d.users.filter(u => kycOf(u).status !== 'none'), list = all.filter(u => st === 'all' || u.kyc.status === st).sort((p, r) => new Date(r.kyc.submitted) - new Date(p.kyc.submitted));
  const n = s => all.filter(u => u.kyc.status === s).length;
  return `<div class="ph"><div><h1>KYC Review</h1><p>Verify member identity before payouts. Check PAN name matches the payout account holder.</p></div></div>
  <div class="stats">${stat('Pending review', n('pending'), 'hourglass', '', n('pending') > 0)}${stat('Verified', n('approved'), 'badge-check')}${stat('Rejected', n('rejected'), 'x-circle')}${stat('Not started', DB.d.users.length - all.length, 'user-x')}</div>
  <div class="tabs">${['pending', 'approved', 'rejected', 'all'].map(s => `<a class="tab ${s === st ? 'on' : ''}" href="#/admin/kyc?status=${s}">${s === 'approved' ? 'Verified' : s[0].toUpperCase() + s.slice(1)} (${s === 'all' ? all.length : n(s)})</a>`).join('')}</div>
  ${table(['Member', 'PAN', 'Document', 'Submitted', 'Status', ''], list.map(u => [uname(u.id), `<code>${esc(u.kyc.pan)}</code>`, esc(u.kyc.docType), fdate(u.kyc.submitted), kycBadge(u), `<button class="btn btn-outline btn-sm" data-kyc="${u.id}">${ic('eye')}Review</button>`]), 'No KYC requests here')}`;
};
function kycReview(uid) {
  const u = Biz.user(uid), k = u.kyc, pm = (u.methods || []).find(m => m.primary);
  const img = (src, l) => src ? `<a href="${src}" target="_blank" class="kdoc"><img src="${src}"><span>${l}</span></a>` : `<div class="kdoc none">${ic('image-off')}<b>${l}</b><span>Not provided</span></div>`;
  const nameMatch = pm && pm.holder ? pm.holder.toLowerCase().replace(/\s+/g, ' ') === k.name.toLowerCase().replace(/\s+/g, ' ') : null;
  const m = modal({ title: 'KYC · ' + u.name, lg: true, body: `<div class="kyc-rv"><div class="uline">${avatar(u, 44)}<div><b>${esc(u.name)}</b><div class="muted small">${u.uid} · ${esc(u.email)}</div></div><span style="margin-left:auto">${kycBadge(u)}</span></div>
    <dl class="kv kv-grid"><div class="kv-c"><dt>Name on PAN</dt><dd>${esc(k.name)}</dd></div><div class="kv-c"><dt>PAN</dt><dd><code>${esc(k.pan)}</code></dd></div><div class="kv-c"><dt>Date of birth</dt><dd>${fdate(k.dob)}</dd></div><div class="kv-c"><dt>Aadhaar</dt><dd>${esc(k.aadhaar)}</dd></div><div class="kv-c"><dt>Document</dt><dd>${esc(k.docType)}</dd></div><div class="kv-c"><dt>Submitted</dt><dd>${ftime(k.submitted)}</dd></div>
    <div class="kv-c"><dt>Payout name match</dt><dd>${nameMatch === null ? '<span class="muted">No payout method yet</span>' : nameMatch ? '<span class="badge b-green">Matches ' + esc(pm.holder) + '</span>' : '<span class="badge b-yellow">Differs: ' + esc(pm.holder) + '</span>'}</dd></div>${k.reason ? `<div class="kv-c"><dt>Last reason</dt><dd style="color:var(--error)">${esc(k.reason)}</dd></div>` : ''}</dl>
    <div class="kd-title">Documents</div><div class="kdocs">${img(k.front, 'Front')}${img(k.back, 'Back')}${img(k.selfie, 'Selfie')}</div></div>`,
    foot: k.status === 'pending' ? `<button class="btn btn-danger" id="kRej">${ic('x')}Reject</button><button class="btn btn-primary" id="kOk">${ic('check')}Approve KYC</button>` : `<button class="btn btn-outline" data-close>Close</button>${k.status === 'approved' ? `<button class="btn btn-danger" id="kRej">Revoke</button>` : ''}` });
  const done = (msg) => { DB.save(); closeModal(); toast(msg); render(); };
  if ($('#kOk', m)) $('#kOk', m).onclick = () => { k.status = 'approved'; k.reviewedBy = Session.admin().name; k.reviewed = new Date().toISOString(); delete k.reason; Biz.notify(u.id, 'KYC verified ✅', 'Your identity is verified. Withdrawals are now unlocked.', 'badge-check'); Biz.audit('Approved KYC for ' + u.uid); done('KYC approved'); };
  if ($('#kRej', m)) $('#kRej', m).onclick = () => promptBox('Reject KYC · ' + u.name, 'Reason (shown to the member)', r => { k.status = 'rejected'; k.reason = r; k.reviewedBy = Session.admin().name; Biz.notify(u.id, 'KYC needs attention', r, 'x-circle'); Biz.audit('Rejected KYC for ' + u.uid + ' — ' + r); DB.save(); toast('KYC rejected'); render(); }, 'e.g. PAN name does not match');
}
/* show KYC on admin user detail + withdrawals */
const _ud = A.userDetail; A.userDetail = id => _ud(id).replace('<dt>Verified</dt>', `<dt>KYC</dt><dd>${kycBadge(Biz.user(id))} <button class="btn btn-ghost btn-sm" data-kyc="${id}">Review</button></dd><dt>Verified</dt>`);
const _wdA2 = A.withdrawals; A.withdrawals = (a, x, q) => _wdA2(a, x, q).replace(/<td class="m-title" data-label="Request">/g, '$&');

/* ---------- hooks ---------- */
const _bU = bindUser; bindUser = function (page, u) { _bU(page, u); if (page === 'kyc') bindKyc(u); };
const _bA = bindAdmin; bindAdmin = function (page, a) { _bA(page, a); $$('[data-kyc]').forEach(b => b.onclick = () => kycReview(b.dataset.kyc)); };
