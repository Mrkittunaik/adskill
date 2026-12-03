/* ===== Extra modules: payout methods, admin team & account creation, mobile welcome ===== */

/* ---------- Payout apps ----------
   Logos: drop official logo files (from each brand's press/brand kit) into img/pay/
   named gpay.svg, phonepe.svg, paytm.svg, bhim.svg, amazonpay.svg — they load automatically.
   Until then a neutral coloured tile with the app's initials is shown. */
const PAY_APPS = {
  gpay: { name: 'Google Pay', short: 'GP', color: '#4285F4', handle: '@okhdfcbank / @okicici / @oksbi' },
  phonepe: { name: 'PhonePe', short: 'Pe', color: '#5F259F', handle: '@ybl / @ibl / @axl' },
  paytm: { name: 'Paytm', short: 'Pt', color: '#00BAF2', handle: '@paytm / @ptyes' },
  bhim: { name: 'BHIM UPI', short: 'BH', color: '#F47920', handle: '@upi' },
  amazonpay: { name: 'Amazon Pay', short: 'AP', color: '#FF9900', handle: '@apl / @yapl' },
  other: { name: 'Other UPI', short: 'UPI', color: '#10B981', handle: 'any@bank' },
};
const BANKS = ['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank', 'Punjab National Bank', 'Bank of Baroda', 'Canara Bank', 'Union Bank of India', 'IndusInd Bank', 'Yes Bank', 'IDFC FIRST Bank', 'Federal Bank', 'Indian Bank', 'Other'];
const payLogo = (key, size = 40) => { const a = PAY_APPS[key] || PAY_APPS.other;
  return `<span class="paylogo" style="width:${size}px;height:${size}px;--pc:${a.color}"><img src="img/pay/${key}.svg" alt="" onerror="this.remove()"><b>${a.short}</b></span>`; };
const bankLogo = (size = 40) => `<span class="paylogo bank" style="width:${size}px;height:${size}px">${ic('landmark')}</span>`;

function methods(u) {
  if (!u.methods) { u.methods = [];
    if (u.payout && u.payout.upi) u.methods.push({ id: 'm' + Date.now() + 1, type: 'upi', app: /okhdfc|okicici|oksbi|okaxis/.test(u.payout.upi) ? 'gpay' : 'other', upi: u.payout.upi, holder: u.payout.holder || u.name, primary: true });
    if (u.payout && u.payout.acct) u.methods.push({ id: 'm' + Date.now() + 2, type: 'bank', holder: u.payout.holder || u.name, bank: u.payout.bank, acct: u.payout.acct, ifsc: u.payout.ifsc, primary: !u.methods.length });
    DB.save(); }
  return u.methods;
}
const pmLabel = m => m.type === 'upi' ? `${PAY_APPS[m.app]?.name || 'UPI'} · ${m.upi}` : `${m.bank} · ${m.acct}`;
const pmIcon = (m, s) => m.type === 'upi' ? payLogo(m.app, s) : bankLogo(s);
function pmTile(m, selectable, checked) {
  return `<label class="pm-tile ${checked ? 'on' : ''}">${selectable ? `<input type="radio" name="pm" value="${m.id}" ${checked ? 'checked' : ''}>` : ''}${pmIcon(m, 42)}
    <div class="pm-info"><b>${m.type === 'upi' ? esc(PAY_APPS[m.app]?.name || 'UPI') : esc(m.bank)}</b>${m.primary ? '<span class="badge b-green">Primary</span>' : ''}<div class="muted small">${esc(m.type === 'upi' ? m.upi : m.acct + ' · ' + m.ifsc)}</div><div class="muted small">${esc(m.holder || '')}</div></div>
    ${selectable ? `<span class="pm-radio"></span>` : `<div class="pm-acts">${m.primary ? '' : `<button class="btn btn-ghost btn-sm" type="button" data-pmprim="${m.id}">Set primary</button>`}<button class="icon-btn" type="button" data-pmdel="${m.id}" title="Remove">${ic('trash-2')}</button></div>`}</label>`;
}
function methodsCard(u) {
  const ms = methods(u);
  return `<div class="card"><div class="card-h"><h3>Payout methods</h3><button class="btn btn-primary btn-sm" type="button" data-addpm>${ic('plus')}Add</button></div>
    <div class="pm-list">${ms.map(m => pmTile(m, false)).join('') || `<div class="empty small">No payout method yet. Add UPI or a bank account.</div>`}</div>
    <p class="muted small" style="margin-top:10px;display:flex;gap:6px">${ic('lock')}Bank account numbers are stored masked.</p></div>`;
}
function addMethodModal(u, onDone) {
  let type = 'upi', app = 'gpay';
  const draw = () => {
    const m = modal({ title: 'Add payout method', body: `<div class="seg"><button type="button" class="${type === 'upi' ? 'on' : ''}" data-ty="upi">${ic('smartphone')}UPI app</button><button type="button" class="${type === 'bank' ? 'on' : ''}" data-ty="bank">${ic('landmark')}Bank account</button></div>
      <form id="pmF" novalidate>${type === 'upi' ? `<label class="small" style="font-weight:500">Choose your UPI app</label>
        <div class="app-grid">${Object.keys(PAY_APPS).map(k => `<button type="button" class="app-pick ${k === app ? 'on' : ''}" data-app="${k}">${payLogo(k, 38)}<span>${PAY_APPS[k].name}</span></button>`).join('')}</div>
        <div class="field"><label>UPI ID</label><input class="input" name="upi" placeholder="yourname${PAY_APPS[app].handle.split(' ')[0]}" autocapitalize="off"><span class="muted small">Common handles: ${PAY_APPS[app].handle}</span></div>
        <div class="field"><label>Name on UPI</label><input class="input" name="holder" value="${esc(u.name)}"></div>`
      : `<div class="field"><label>Account holder name</label><input class="input" name="holder" value="${esc(u.name)}"></div>
        <div class="field"><label>Bank</label><select class="input" name="bank">${BANKS.map(b => `<option>${b}</option>`).join('')}</select></div>
        <div class="field"><label>Account number</label><input class="input" name="acct" inputmode="numeric" placeholder="9–18 digits"></div>
        <div class="field"><label>Confirm account number</label><input class="input" name="acct2" inputmode="numeric"></div>
        <div class="field"><label>IFSC code</label><input class="input" name="ifsc" placeholder="e.g. HDFC0001234" style="text-transform:uppercase"></div>`}
        <label class="check"><input type="checkbox" name="primary" ${methods(u).length ? '' : 'checked'}>Set as primary payout method</label></form>`,
      foot: `<button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary" id="pmS">${ic('check')}Save method</button>` });
    $$('[data-ty]', m).forEach(b => b.onclick = () => { type = b.dataset.ty; draw(); });
    $$('[data-app]', m).forEach(b => b.onclick = () => { app = b.dataset.app; const keep = $('[name=upi]', m).value; draw(); $('[name=upi]').value = keep; });
    $('#pmS', m).onclick = () => { const f = $('#pmF', m), v = formData(f); clearErr(f); let rec;
      if (type === 'upi') { if (!/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(v.upi.trim())) return fieldErr(f, 'upi', 'Enter a valid UPI ID, e.g. name@okhdfcbank');
        if (methods(u).some(x => x.upi === v.upi.trim().toLowerCase())) return fieldErr(f, 'upi', 'This UPI ID is already added');
        rec = { type, app, upi: v.upi.trim().toLowerCase(), holder: v.holder.trim() };
      } else { if (v.holder.trim().length < 3) return fieldErr(f, 'holder', 'Enter the account holder name');
        if (!/^\d{9,18}$/.test(v.acct)) return fieldErr(f, 'acct', 'Account number must be 9–18 digits'); if (v.acct !== v.acct2) return fieldErr(f, 'acct2', 'Account numbers do not match');
        if (!/^[A-Z]{4}0[A-Z0-9]{6}$/i.test(v.ifsc)) return fieldErr(f, 'ifsc', 'Invalid IFSC (11 characters, 5th is 0)');
        rec = { type, holder: v.holder.trim(), bank: v.bank, acct: 'XXXXXX' + v.acct.slice(-4), ifsc: v.ifsc.toUpperCase() }; }
      rec.id = 'm' + Date.now(); const ms = methods(u); if (v.primary || !ms.length) ms.forEach(x => x.primary = false); rec.primary = !!v.primary || !ms.length; ms.push(rec);
      DB.save(); closeModal(); toast('Payout method added'); onDone ? onDone() : render(); };
  };
  draw();
}
function bindMethods(u) {
  $$('[data-addpm]').forEach(b => b.onclick = () => addMethodModal(u));
  $$('[data-pmdel]').forEach(b => b.onclick = e => { e.preventDefault(); confirmBox('Remove this payout method?', () => { const ms = methods(u), i = ms.findIndex(x => x.id === b.dataset.pmdel), was = ms[i].primary; ms.splice(i, 1); if (was && ms[0]) ms[0].primary = true; DB.save(); toast('Removed'); render(); }, true); });
  $$('[data-pmprim]').forEach(b => b.onclick = e => { e.preventDefault(); methods(u).forEach(x => x.primary = x.id === b.dataset.pmprim); DB.save(); toast('Primary method updated'); render(); });
}

/* ---------- Withdrawals page (replaces original) ---------- */
U.withdrawals = function (u) {
  const w = Biz.wallet(u.id), min = DB.d.settings.minWithdraw, ms = methods(u), prim = ms.find(m => m.primary) || ms[0];
  const list = DB.d.withdrawals.filter(x => x.uid === u.id).sort((a, b) => new Date(b.date) - new Date(a.date));
  const quick = [min, 1000, 2000, Math.floor(w.available / 100) * 100].filter((v, i, a) => v >= min && v <= w.available && a.indexOf(v) === i);
  return `<div class="ph"><div><h1>Withdrawals</h1><p>Withdraw to Google Pay, PhonePe, Paytm, any UPI app or your bank account.</p></div></div>
  <div class="wd-hero"><div><span class="muted small">Available to withdraw</span><div class="wd-bal" data-count="${w.available}" data-cur>${inr(w.available)}</div><span class="muted small">Minimum ${inr(min)} · ${inr(w.inProcess)} in process</span></div><span class="wd-ic">${ic('wallet')}</span></div>
  <div class="row"><form class="card" id="wdForm2" novalidate><div class="card-h"><h3>New withdrawal</h3></div>
    <div class="field"><label>Amount</label><div class="amt-in"><span>₹</span><input class="input" name="amount" type="number" inputmode="numeric" min="${min}" placeholder="0"></div>
      ${quick.length ? `<div class="quick">${quick.map(q => `<button type="button" class="chip" data-q="${q}">${inr(q)}</button>`).join('')}</div>` : ''}</div>
    <div class="field"><label style="display:flex;justify-content:space-between;align-items:center">Send to <button type="button" class="btn btn-ghost btn-sm" data-addpm>${ic('plus')}Add method</button></label>
      <div class="pm-list">${ms.map(m => pmTile(m, true, m === prim)).join('') || `<button type="button" class="pm-empty" data-addpm>${ic('plus-circle')}<b>Add a payout method</b><span class="muted small">Google Pay, PhonePe, Paytm, BHIM or bank account</span><span class="app-row">${['gpay', 'phonepe', 'paytm', 'bhim'].map(k => payLogo(k, 30)).join('')}${bankLogo(30)}</span></button>`}</div></div>
    <button class="btn btn-primary btn-block btn-lg" ${!ms.length || w.available < min ? 'disabled' : ''}>${ic('send')}Withdraw now</button>
    ${w.available < min ? `<p class="muted small center" style="margin-top:8px">You need at least ${inr(min)} available to withdraw.</p>` : '<p class="muted small center" style="margin-top:8px">Verified by our finance team within 2–3 working days.</p>'}</form>
    <div class="card"><div class="card-h"><h3>How payouts work</h3></div><div class="tl">${[['pending', 'Requested', 'We received your request'], ['approved', 'Approved', 'Verified by finance team'], ['processing', 'Processing', 'Transfer initiated'], ['paid', 'Paid', 'Money sent with UTR reference']].map(([s, t, d]) => `<div class="tl-i"><span class="tl-dot ${s}"></span><div><b>${t}</b><div class="muted small">${d}</div></div></div>`).join('')}</div>
      <div class="app-row" style="margin-top:14px;justify-content:flex-start">${['gpay', 'phonepe', 'paytm', 'bhim', 'amazonpay'].map(k => payLogo(k, 32)).join('')}${bankLogo(32)}</div></div></div>
  <div class="card"><div class="card-h"><h3>Request history</h3></div>${table(['Request ID', 'Amount', 'Sent to', 'Requested', 'Status', 'Reference / Reason'], list.map(x => [x.id, `<b>${inr(x.amount)}</b>`, x.pm ? `<div class="uline">${pmIcon(x.pm, 26)}<span class="small">${esc(pmLabel(x.pm))}</span></div>` : '<span class="muted small">Bank / UPI</span>', fdate(x.date), badge(x.status), x.payref || (x.reason ? `<span style="color:var(--error)">${esc(x.reason)}</span>` : '<span class="muted">—</span>')]), 'No withdrawal requests yet')}</div>`;
};
/* Profile: replace the old payout form with payout methods */
const _profile = U.profile;
U.profile = u => _profile(u).replace(/<form class="card" id="payoutForm">[\s\S]*?<\/form>/, methodsCard(u));

function bindWithdraw(u) {
  bindMethods(u);
  const f = $('#wdForm2'); if (!f) return;
  $$('[data-q]', f).forEach(b => b.onclick = () => { f.amount.value = b.dataset.q; $$('[data-q]', f).forEach(x => x.classList.toggle('on', x === b)); });
  $$('.pm-tile input', f).forEach(i => i.onchange = () => $$('.pm-tile', f).forEach(t => t.classList.toggle('on', t.querySelector('input').checked)));
  f.onsubmit = e => { e.preventDefault(); clearErr(f); if ((u.kyc || {}).status !== 'approved') return toast('Complete KYC verification before withdrawing', 'bad'); const amt = Math.floor(+f.amount.value), w = Biz.wallet(u.id), min = DB.d.settings.minWithdraw;
    const pm = methods(u).find(m => m.id === (f.querySelector('[name=pm]:checked') || {}).value);
    if (!amt || amt < min) return fieldErr(f, 'amount', 'Minimum withdrawal is ' + inr(min)); if (amt > w.available) return fieldErr(f, 'amount', 'Exceeds available balance (' + inr(w.available) + ')');
    if (!pm) return toast('Choose where to send the money', 'bad');
    if (DB.d.withdrawals.some(x => x.uid === u.id && x.status === 'pending')) return fieldErr(f, 'amount', 'You already have a pending request');
    const m = modal({ title: 'Confirm withdrawal', body: `<div class="center"><div class="sh-amt">${inr(amt)}</div><p class="muted" style="margin:6px 0 16px">will be sent to</p></div>${pmTile(pm, false).replace(/<div class="pm-acts">[\s\S]*?<\/div><\/label>/, '</label>')}`, foot: `<button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary" id="wdOk">${ic('check')}Confirm</button>` });
    $('#wdOk', m).onclick = () => { const id = 'WD' + (3000 + DB.d.withdrawals.length + 1), now = new Date().toISOString();
      DB.d.withdrawals.unshift({ id, uid: u.id, amount: amt, status: 'pending', date: now, payref: '', reason: '', pm: { ...pm } });
      DB.d.ledger.push({ id: 'TX' + (9000 + DB.d.ledger.length), uid: u.id, type: 'debit', amount: amt, note: 'Withdrawal ' + id, date: now });
      Biz.notify(u.id, 'Withdrawal requested', inr(amt) + ' to ' + pmLabel(pm) + ' is under review.', 'wallet'); DB.save();
      $('.modal-b', m).innerHTML = `<div class="center" style="padding:16px 0"><div class="check-anim">${ic('check')}</div><h3 style="margin-top:14px">Request submitted 🎉</h3><p class="muted">${inr(amt)} → ${esc(pmLabel(pm))}<br>Request ID ${id}</p></div>`; $('.modal-f', m).innerHTML = `<button class="btn btn-primary" data-close>Done</button>`; icons(); blast();
      m.addEventListener('click', ev => { if (ev.target.closest('[data-close]') || ev.target === m) render(); }); };
  };
}

/* ---------- Credentials card (shared by admin + user creation) ---------- */
const genPass = () => { const c = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'; let s = ''; for (let i = 0; i < 10; i++) s += c[Math.floor(Math.random() * c.length)]; return s + '@' + Math.floor(Math.random() * 90 + 10); };
function credsModal({ title, name, role, email, pass, url }) {
  const text = `Hello ${name},\n\nYour ${DB.d.content.brand} ${role} account is ready.\n\nLogin: ${url}\nEmail: ${email}\nPassword: ${pass}\n\nPlease change your password after first login.`;
  const m = modal({ title, body: `<div class="center" style="margin-bottom:14px"><div class="check-anim">${ic('user-check')}</div><h3 style="margin-top:10px">${esc(name)}</h3><span class="badge b-blue">${esc(role)}</span></div>
    <div class="cred"><div class="cred-r"><span>Login URL</span><code>${esc(url)}</code><button class="icon-btn" data-cp="${esc(url)}">${ic('copy')}</button></div>
    <div class="cred-r"><span>Email</span><code>${esc(email)}</code><button class="icon-btn" data-cp="${esc(email)}">${ic('copy')}</button></div>
    <div class="cred-r"><span>Password</span><code>${esc(pass)}</code><button class="icon-btn" data-cp="${esc(pass)}">${ic('copy')}</button></div></div>
    <div class="notice" style="margin-top:12px">${ic('alert-triangle')}<span>Share these details privately. The password is shown only once.</span></div>`,
    foot: `<a class="btn btn-outline" target="_blank" href="https://wa.me/?text=${encodeURIComponent(text)}">${ic('message-circle')}WhatsApp</a><a class="btn btn-outline" href="mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('Your ' + DB.d.content.brand + ' login')}&body=${encodeURIComponent(text)}">${ic('mail')}Email</a><button class="btn btn-primary" id="cpAll">${ic('copy')}Copy all</button>` });
  $$('[data-cp]', m).forEach(b => b.onclick = () => copy(b.dataset.cp)); $('#cpAll', m).onclick = () => copy(text);
}
const siteUrl = h => location.origin + location.pathname + h;

/* ---------- Admin: Team (Super Admin only) ---------- */
ADMIN_NAV.splice(ADMIN_NAV.length - 1, 0, ['team', 'Admin Team', 'shield-check']);
PERMS['Super Admin'].push('team');
DB.d.admins.forEach(a => { a.status = a.status || 'active'; a.created = a.created || DB.d.users[0].created; a.mobile = a.mobile || ''; });
A.team = function (me) {
  const D = DB.d.admins;
  return `<div class="ph"><div><h1>Admin Team</h1><p>Create staff accounts, assign roles and share login details.</p></div><div class="acts"><button class="btn btn-primary" id="newAdmin">${ic('user-plus')}Create admin account</button></div></div>
  <div class="stats">${stat('Total admins', D.length, 'users')}${stat('Active', D.filter(a => a.status === 'active').length, 'check-circle')}${stat('Finance', D.filter(a => a.role === 'Finance Manager').length, 'indian-rupee')}${stat('Support', D.filter(a => a.role === 'Support Manager').length, 'life-buoy')}</div>
  <div class="team-grid">${D.map(a => `<div class="team-card ${a.status !== 'active' ? 'off' : ''}"><div class="tc-top">${avatar(a, 46)}<div style="min-width:0;flex:1"><b>${esc(a.name)}</b>${a.id === me.id ? ' <span class="badge">You</span>' : ''}<div class="muted small tc-e">${esc(a.email)}</div></div>${badge(a.status)}</div>
    <div class="tc-role"><span class="badge b-blue">${ic('shield')}${esc(a.role)}</span><span class="muted small">${(PERMS[a.role] || []).length} modules</span></div>
    <div class="tc-meta muted small"><span>${ic('calendar')}Added ${fdate(a.created)}</span><span>${ic('log-in')}${a.lastLogin ? ago(a.lastLogin) : 'Never logged in'}</span></div>
    <div class="tc-acts"><button class="btn btn-outline btn-sm" data-arole="${a.id}">${ic('pencil')}Edit</button><button class="btn btn-outline btn-sm" data-areset="${a.id}">${ic('key-round')}Reset password</button>${a.id !== me.id ? `<button class="btn btn-sm ${a.status === 'active' ? 'btn-danger' : 'btn-outline'}" data-astat="${a.id}">${a.status === 'active' ? 'Disable' : 'Enable'}</button><button class="icon-btn" data-adel="${a.id}" title="Delete">${ic('trash-2')}</button>` : ''}</div></div>`).join('')}</div>
  <div class="card" style="margin-top:16px"><div class="card-h"><h3>What each role can access</h3></div>${table(['Module', ...Object.keys(PERMS)], ADMIN_NAV.map(([k, l]) => [l, ...Object.keys(PERMS).map(r => PERMS[r].includes(k) ? `<span style="color:var(--success)">${ic('check')}</span>` : `<span class="muted">${ic('minus')}</span>`)]))}</div>`;
};
function adminForm(a) {
  const isNew = !a; a = a || { name: '', email: '', mobile: '', role: 'Admin' };
  const m = modal({ title: isNew ? 'Create admin account' : 'Edit ' + a.name, body: `<form id="aF" novalidate><div class="field"><label>Full name</label><input class="input" name="name" value="${esc(a.name)}"></div>
    <div class="grid2"><div class="field"><label>Email (login ID)</label><input class="input" name="email" type="email" value="${esc(a.email)}"></div><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${esc(a.mobile || '')}"></div></div>
    <div class="field"><label>Role</label><div class="role-pick">${Object.keys(PERMS).map(r => `<label class="role-opt"><input type="radio" name="role" value="${r}" ${r === a.role ? 'checked' : ''}><span><b>${r}</b><small class="muted">${PERMS[r].length} modules · ${PERMS[r].slice(1, 4).join(', ')}…</small></span></label>`).join('')}</div></div>
    ${isNew ? `<div class="field"><label>Password</label><div style="display:flex;gap:8px"><input class="input" name="pass" value="${genPass()}"><button type="button" class="btn btn-outline" id="gen" title="Generate">${ic('refresh-cw')}</button></div></div>` : ''}</form>`,
    foot: `<button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary" id="aS">${isNew ? 'Create & get login' : 'Save'}</button>` });
  if ($('#gen', m)) $('#gen', m).onclick = () => { $('[name=pass]', m).value = genPass(); };
  $('#aS', m).onclick = () => { const f = $('#aF', m), v = formData(f); clearErr(f);
    if (v.name.trim().length < 3) return fieldErr(f, 'name', 'Enter a name'); if (!/^\S+@\S+\.\S+$/.test(v.email)) return fieldErr(f, 'email', 'Enter a valid email');
    if (DB.d.admins.some(x => x !== a && x.email === v.email.toLowerCase())) return fieldErr(f, 'email', 'Email already used by another admin');
    if (isNew && (v.pass || '').length < 8) return fieldErr(f, 'pass', 'Minimum 8 characters');
    Object.assign(a, { name: v.name.trim(), email: v.email.toLowerCase(), mobile: v.mobile, role: v.role });
    if (isNew) { Object.assign(a, { id: 'a' + Date.now(), pass: v.pass, status: 'active', created: new Date().toISOString() }); DB.d.admins.push(a); }
    Biz.audit((isNew ? 'Created admin ' : 'Updated admin ') + a.email + ' (' + a.role + ')'); DB.save(); closeModal(); render();
    if (isNew) setTimeout(() => credsModal({ title: 'Admin account created', name: a.name, role: a.role, email: a.email, pass: v.pass, url: siteUrl('#/admin-login') }), 80); else toast('Admin updated'); };
}

/* ---------- Admin: create member account ---------- */
function userCreateModal() {
  const m = modal({ title: 'Create member account', body: `<form id="ucF" novalidate><div class="field"><label>Full name</label><input class="input" name="name"></div>
    <div class="grid2"><div class="field"><label>Email</label><input class="input" name="email" type="email"></div><div class="field"><label>Mobile</label><input class="input" name="mobile" maxlength="10"></div></div>
    <div class="grid2"><div class="field"><label>Assign package</label><select class="input" name="pkg"><option value="">No package</option>${DB.d.packages.filter(p => p.status === 'active').map(p => `<option value="${p.id}">${esc(p.name)} · ${inr(p.price)}</option>`).join('')}</select></div>
    <div class="field"><label>Referred by (code)</label><input class="input" name="ref" placeholder="optional" style="text-transform:uppercase"></div></div>
    <div class="field"><label>Password</label><div style="display:flex;gap:8px"><input class="input" name="pass" value="${genPass()}"><button type="button" class="btn btn-outline" id="gen2">${ic('refresh-cw')}</button></div></div>
    <div class="notice info">${ic('info')}<span>Packages assigned here are marked as an admin grant (no payment, no commission).</span></div></form>`,
    foot: `<button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary" id="ucS">Create & get login</button>` });
  $('#gen2', m).onclick = () => { $('[name=pass]', m).value = genPass(); };
  $('#ucS', m).onclick = () => { const f = $('#ucF', m), v = formData(f); clearErr(f);
    if (v.name.trim().length < 3) return fieldErr(f, 'name', 'Enter a name');
    if (!/^\S+@\S+\.\S+$/.test(v.email)) return fieldErr(f, 'email', 'Invalid email'); if (DB.d.users.some(u => u.email === v.email.toLowerCase())) return fieldErr(f, 'email', 'Email already registered');
    if (!/^[6-9]\d{9}$/.test(v.mobile)) return fieldErr(f, 'mobile', 'Invalid mobile'); if (DB.d.users.some(u => u.mobile === v.mobile)) return fieldErr(f, 'mobile', 'Mobile already registered');
    let ref = null; if (v.ref) { ref = DB.d.users.find(u => u.ref === v.ref.trim().toUpperCase()); if (!ref) return fieldErr(f, 'ref', 'Invalid code'); }
    if (v.pass.length < 6) return fieldErr(f, 'pass', 'Minimum 6 characters');
    const n = DB.d.users.length + 1, u = { id: 'u' + Date.now(), uid: 'GP' + (10000 + n), name: v.name.trim(), email: v.email.toLowerCase(), mobile: v.mobile, pass: v.pass, role: 'user', status: 'active', verified: true,
      ref: v.name.trim().split(' ')[0].toUpperCase().slice(0, 5) + Math.floor(1000 + Math.random() * 9000), referredBy: ref ? ref.id : null, created: new Date().toISOString(), pkg: v.pkg || null, pkgDate: v.pkg ? new Date().toISOString() : null,
      profile: { address: '', state: '', city: '', dob: '', avatar: '' }, payout: {}, prefs: { email: true, sms: false, referral: true, commission: true }, createdBy: Session.admin().name };
    DB.d.users.push(u); Biz.notify(u.id, 'Welcome to ' + DB.d.content.brand + '!', 'Your account was created by our team.' + (u.pkg ? ' ' + Biz.pkg(u.pkg).name + ' is active.' : ''), 'party-popper');
    Biz.audit('Created member ' + u.uid + (u.pkg ? ' with ' + Biz.pkg(u.pkg).name + ' (admin grant)' : '')); DB.save(); closeModal(); render();
    setTimeout(() => credsModal({ title: 'Member account created', name: u.name, role: 'Member', email: u.email, pass: v.pass, url: siteUrl('#/login') }), 80); };
}
const _users = A.users;
A.users = (a, arg, q) => { const h = _users(a, arg, q); return arg ? h : h.replace('<div class="acts">', `<div class="acts"><button class="btn btn-primary" id="newUser">${ic('user-plus')}Create user</button>`); };
const _wdA = A.withdrawals;
A.withdrawals = (a, x, q) => _wdA(a, x, q);

/* hook binds */
const _bindUser = bindUser;
bindUser = function (page, u) { _bindUser(page, u); if (page === 'withdrawals' || page === 'profile') bindWithdraw(u); };
const _bindAdmin = bindAdmin;
bindAdmin = function (page, a) {
  _bindAdmin(page, a);
  if ($('#newUser')) $('#newUser').onclick = userCreateModal;
  if ($('#newAdmin')) $('#newAdmin').onclick = () => adminForm();
  $$('[data-arole]').forEach(b => b.onclick = () => adminForm(DB.d.admins.find(x => x.id === b.dataset.arole)));
  $$('[data-areset]').forEach(b => b.onclick = () => { const x = DB.d.admins.find(y => y.id === b.dataset.areset); confirmBox(`Generate a new password for <b>${esc(x.name)}</b>?`, () => { const p = genPass(); x.pass = p; Biz.audit('Reset password for ' + x.email); DB.save(); credsModal({ title: 'Password reset', name: x.name, role: x.role, email: x.email, pass: p, url: siteUrl('#/admin-login') }); }); });
  $$('[data-astat]').forEach(b => b.onclick = () => { const x = DB.d.admins.find(y => y.id === b.dataset.astat); x.status = x.status === 'active' ? 'disabled' : 'active'; Biz.audit((x.status === 'active' ? 'Enabled ' : 'Disabled ') + x.email); DB.save(); toast('Admin ' + x.status); render(); });
  $$('[data-adel]').forEach(b => b.onclick = () => { const x = DB.d.admins.find(y => y.id === b.dataset.adel); confirmBox(`Delete admin <b>${esc(x.name)}</b>? They will lose access immediately.`, () => { DB.d.admins.splice(DB.d.admins.indexOf(x), 1); Biz.audit('Deleted admin ' + x.email); DB.save(); toast('Admin deleted'); render(); }, true); });
};
STATUS.disabled = 'b-red';

/* ---------- Mobile full-screen welcome (app style) ---------- */
function showWelcome() {
  if (innerWidth > 760 || sessionStorage.getItem('gp_welcomed') || !/^#?\/?$|^#\/(about|packages|courses|affiliate|contact)/.test(location.hash)) return false;
  const slides = [['graduation-cap', 'Learn real skills', 'Meta Ads, Google Ads, SEO, content and freelancing in short practical lessons.'], ['play-circle', 'Learn at your pace', 'Watch on your phone, track progress and download resources anytime.'], ['share-2', 'Share & earn honestly', 'Recommend courses and earn a commission on genuine sales — fully transparent.']];
  const el = document.createElement('div'); el.id = 'welcome';
  el.innerHTML = `<div class="wl-top"><div class="wl-blob b1"></div><div class="wl-blob b2"></div>
      <div class="wl-brand"><span class="logo-mark">${ic('rocket')}</span>${esc(DB.d.content.brand)}</div>
      <div class="wl-photo"><img src="img/p1.png" alt=""><div class="wl-chip c1">${ic('badge-check')}Certified</div><div class="wl-chip c2">${ic('users')}12K+ learners</div></div></div>
    <div class="wl-bottom"><div class="wl-slides">${slides.map(([i, t, d], k) => `<div class="wl-slide ${k ? '' : 'on'}"><span class="wl-ic">${ic(i)}</span><h2>${t}</h2><p>${d}</p></div>`).join('')}</div>
      <div class="wl-dots">${slides.map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div>
      <button class="btn btn-primary btn-lg btn-block wl-go">Get Started ${ic('arrow-right')}</button>
      <div class="wl-links"><a href="#/login" data-wl>I already have an account</a></div></div>`;
  document.body.appendChild(el); icons(); document.body.style.overflow = 'hidden';
  let k = 0; const S = $$('.wl-slide', el), Dt = $$('.wl-dots i', el);
  const to = n => { k = (n + S.length) % S.length; S.forEach((s, i) => s.classList.toggle('on', i === k)); Dt.forEach((d, i) => d.classList.toggle('on', i === k)); };
  const t = setInterval(() => to(k + 1), 3200);
  Dt.forEach((d, i) => d.onclick = () => to(i));
  let sx = 0; el.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true }); el.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) to(k + (dx < 0 ? 1 : -1)); });
  const close = () => { clearInterval(t); sessionStorage.setItem('gp_welcomed', 1); el.classList.add('out'); document.body.style.overflow = ''; setTimeout(() => el.remove(), 550); };
  $('.wl-go', el).onclick = close; $('[data-wl]', el).onclick = close;
  return true;
}
window.addEventListener('DOMContentLoaded', () => { if (showWelcome()) { const s = $('#splash'); if (s) s.remove(); } });
window.addEventListener('hashchange', () => { if ($('#modal')) closeModal(); }, true);
