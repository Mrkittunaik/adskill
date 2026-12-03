/* ===== Member dashboard (10 pages + notifications + support) ===== */
const USER_NAV = [
  ['overview', 'Overview', 'layout-dashboard'], ['profile', 'My Profile', 'user'], ['package', 'My Package', 'package'], ['courses', 'My Courses', 'book-open'],
  ['referrals', 'My Referrals', 'share-2'], ['commissions', 'Commission History', 'indian-rupee'], ['wallet', 'My Wallet', 'wallet'], ['withdrawals', 'Withdrawals', 'landmark'],
  ['payments', 'Payment History', 'receipt'], ['notifications', 'Notifications', 'bell'], ['support', 'Support', 'life-buoy'], ['settings', 'Settings', 'settings'],
];

function appShell({ nav, base, cur, title, user, inner, isAdmin = false, bottom }) {
  const unread = isAdmin ? 0 : DB.d.notifications.filter(n => (n.uid === user.id || n.uid === null) && !n.read).length;
  const counts = isAdmin ? { withdrawals: DB.d.withdrawals.filter(w => w.status === 'pending').length, support: DB.d.tickets.filter(t => t.status === 'open').length, commissions: DB.d.commissions.filter(c => c.status === 'pending').length } : { notifications: unread };
  return `<div class="app">
  <aside class="sidebar" id="sidebar"><div class="sb-head">${isAdmin ? `<a href="#/admin" class="logo"><span class="logo-mark" style="background:#111827">${ic('shield-check')}</span>Admin</a>` : LOGO()}<button class="icon-btn sb-close" id="sbClose" aria-label="Collapse menu">${ic('x')}</button></div>
    <button class="sb-toggle" id="sbToggle" aria-label="Expand menu">${ic('panel-left-open')}</button>
    <nav class="sb-nav"><div class="sb-label"><span>${isAdmin ? 'Management' : 'Menu'}</span></div>
      ${nav.map(([k, l, i]) => `<a href="${base}/${k === 'overview' ? '' : k}" class="sb-link ${cur === k ? 'active' : ''}" title="${l}">${ic(i)}<span class="t">${l}</span>${counts[k] ? `<span class="cnt">${counts[k]}</span>` : ''}</a>`).join('')}
      <div class="sb-label"><span>Other</span></div>
      <a href="#/" class="sb-link" title="View website">${ic('globe')}<span class="t">View website</span></a><a href="#/help" class="sb-link" title="Help Center">${ic('help-circle')}<span class="t">Help Center</span></a>
      <a href="javascript:void(0)" class="sb-link" id="logout" title="Logout">${ic('log-out')}<span class="t">Logout</span></a></nav>
    <div class="sb-foot"><div class="sb-user">${avatar(user)}<div class="t" style="min-width:0"><div class="n">${esc(user.name)}</div><div class="e">${esc(isAdmin ? user.role : user.email)}</div></div></div></div></aside>
  <div class="sb-overlay" id="sbOv"></div>
  <div class="main"><header class="topbar"><button class="icon-btn menu-btn" id="sbOpen">${ic('menu')}</button>
    <div class="search">${ic('search')}<input placeholder="Search…" id="gsearch"></div>
    <div class="tb-right">${Theme.btn()}${isAdmin ? `<span class="badge b-blue">${esc(user.role)}</span>` : (user.pkg ? `<span class="badge b-green">${ic('crown')}${esc(Biz.pkg(user.pkg).name)}</span>` : `<a href="#/packages" class="btn btn-primary btn-sm">Upgrade</a>`)}
      <div class="bell-wrap"><button class="icon-btn" id="bellBtn" aria-label="Notifications">${ic('bell')}${(isAdmin ? adminFeed().filter(x => x.unread).length : unread) ? '<span class="dot"></span>' : ''}</button><div class="bell-panel" id="bellPanel"></div></div>
      <a href="${base}/${isAdmin ? 'settings' : 'profile'}">${avatar(user, 34)}</a></div></header>
    <div class="content page-anim" id="content">${inner}</div></div>
  ${false ? `<nav class="bnav">${bottom.map(([k, l, i]) => `<a href="${base}/${k === 'overview' ? '' : k}" class="${cur === k ? 'active' : ''}">${ic(i)}${l}</a>`).join('')}<button id="bMore">${ic('grid-2x2')}More</button></nav>` : ''}
  </div>`;
}
function adminFeed() {
  const seen = +(localStorage.getItem('gp_admin_seen') || 0), D = DB.d, f = [];
  D.payments.forEach(p => f.push({ icon: p.status === 'success' ? 'shopping-bag' : 'alert-circle', title: p.status === 'success' ? 'New package sale' : 'Payment ' + p.status, body: (Biz.user(p.uid)?.name || 'User') + ' · ' + Biz.pkg(p.pkg).name + ' · ' + inr(p.amount), date: p.date, link: '#/admin/payments' }));
  D.withdrawals.filter(w => w.status === 'pending').forEach(w => f.push({ icon: 'landmark', title: 'Withdrawal request', body: (Biz.user(w.uid)?.name) + ' requested ' + inr(w.amount), date: w.date, link: '#/admin/withdrawals' }));
  D.users.forEach(x => f.push({ icon: 'user-plus', title: 'New registration', body: x.name + ' (' + x.uid + ')', date: x.created, link: '#/admin/users/' + x.id }));
  D.tickets.filter(t => t.status === 'open').forEach(t => f.push({ icon: 'life-buoy', title: 'Support ticket ' + t.id, body: t.subject, date: t.date, link: '#/admin/support/' + t.id }));
  return f.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 15).map(x => ({ ...x, unread: new Date(x.date) > seen }));
}
function bellPanel(isAdmin, user) {
  const items = isAdmin ? adminFeed() : DB.d.notifications.filter(n => n.uid === user.id || n.uid === null).slice(0, 8).map(n => ({ ...n, unread: !n.read, link: '#/app/notifications' }));
  const n = items.filter(x => x.unread).length;
  return `<div class="bp-h"><b>Notifications</b>${n ? `<span class="badge b-green">${n} new</span>` : ''}<button class="btn btn-ghost btn-sm" id="bpRead" style="margin-left:auto">${ic('check-check')}Mark all read</button></div>
  <div class="bp-list">${items.map((x, i) => `<a href="${x.link}" class="bp-item ${x.unread ? 'unread' : ''}" style="animation-delay:${i * 30}ms"><span class="ico">${ic(x.icon)}</span><div style="flex:1;min-width:0"><b>${esc(x.title)}</b><div class="muted small bp-t">${esc(x.body)}</div><div class="muted small">${ago(x.date)}</div></div>${x.unread ? '<span class="ud"></span>' : ''}</a>`).join('') || '<div class="empty">You’re all caught up 🎉</div>'}</div>
  ${isAdmin ? '' : `<a href="#/app/notifications" class="bp-f">View all notifications ${ic('arrow-right')}</a>`}`;
}
function bindShell() {
  const bb = $('#bellBtn'), bp = $('#bellPanel');
  if (bb) { const isAdmin = !!Session.admin(), who = isAdmin ? Session.admin() : Session.user();
    const fill = () => { bp.innerHTML = bellPanel(isAdmin, who); icons(); $('#bpRead').onclick = e => { e.stopPropagation();
      if (isAdmin) localStorage.setItem('gp_admin_seen', Date.now()); else DB.d.notifications.forEach(n => { if (n.uid === who.id || n.uid === null) n.read = true; });
      DB.save(); fill(); const d = bb.querySelector('.dot'); if (d) d.remove(); $$('.sb-link .cnt').forEach(c => { if (c.closest('a').href.includes('notifications')) c.remove(); }); }; };
    bb.onclick = e => { e.stopPropagation(); const open = bp.classList.toggle('open'); if (open) fill(); };
    document.onclick = e => { if (!e.target.closest('.bell-wrap')) bp.classList.remove('open'); };
    bp.onclick = e => { if (e.target.closest('.bp-item')) bp.classList.remove('open'); }; }
  const sb = $('#sidebar'), ov = $('#sbOv'); if (!sb) return;
  const open = () => { sb.classList.add('open'); ov.classList.add('on'); }, close = () => { sb.classList.remove('open'); ov.classList.remove('on'); };
  $('#sbOpen').onclick = () => sb.classList.contains('open') ? close() : open(); $('#sbToggle').onclick = open; $('#sbClose').onclick = close; ov.onclick = close;
  $$('.sb-link', sb).forEach(a => a.addEventListener('click', close));
  if (sessionStorage.getItem('gp_open_sb')) { sessionStorage.removeItem('gp_open_sb'); if (innerWidth <= 960) setTimeout(open, 350); }
  $('#logout').onclick = () => confirmBox('Do you want to logout?', () => { if (Session.admin()) { Biz.audit('Logged out'); DB.save(); } Session.clear(); toast('Logged out'); go('#/'); });
}

const U = {
  overview(u) {
    const w = Biz.wallet(u.id), refs = Biz.referrals(u.id), conv = refs.filter(r => r.pkg).length;
    const ch = byMonth(refs.map(r => ({ date: r.created })));
    const txs = DB.d.ledger.filter(t => t.uid === u.id).sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
    const notes = DB.d.notifications.filter(n => n.uid === u.id || n.uid === null).slice(0, 4);
    const p = u.pkg && Biz.pkg(u.pkg);
    return `<div class="ph"><div><h1>Welcome back, ${esc(u.name.split(' ')[0])} 👋</h1><p>Here’s what’s happening with your learning and referrals.</p></div><div class="acts"><button class="btn btn-outline" data-copy="${refLink(u)}">${ic('link')}Copy referral link</button><a href="#/app/courses" class="btn btn-primary">${ic('play')}Continue learning</a></div></div>
    ${!p ? `<div class="notice" style="margin-bottom:16px">${ic('sparkles')}<span>You don’t have an active package yet. <a href="#/packages" style="font-weight:600;text-decoration:underline">Choose a package</a> to unlock courses.</span></div>` : ''}
    <div class="stats">${stat('Active package', p ? p.name : 'None', 'package', p ? 'Since ' + fdate(u.pkgDate) : 'Not purchased')}${stat('Total referrals', refs.length, 'users', conv + ' converted')}${money('Total commission', w.earned, 'indian-rupee', inr(w.pending) + ' pending')}${money('Available balance', w.available, 'wallet', inr(w.withdrawn) + ' withdrawn', true)}</div>
    <div class="row"><div class="card"><div class="card-h"><h3>Referral statistics</h3><span class="badge">Last 6 months</span></div>${barChart(ch.labels, ch.values)}</div>
      <div class="card"><div class="card-h"><h3>Your referral code</h3></div><div class="ref-code">${u.ref}</div><div class="ref-box"><code>${refLink(u)}</code><button class="btn btn-primary btn-sm" data-copy="${refLink(u)}">${ic('copy')}</button></div>
      <div class="kv" style="margin-top:16px;grid-template-columns:1fr auto"><dt>Pending commission</dt><dd><b>${inr(w.pending)}</b></dd><dt>In withdrawal</dt><dd><b>${inr(w.inProcess)}</b></dd><dt>Total withdrawn</dt><dd><b>${inr(w.withdrawn)}</b></dd></div>
      <a href="#/app/withdrawals" class="btn btn-outline btn-block" style="margin-top:14px">${ic('landmark')}Request withdrawal</a></div></div>
    <div class="row"><div class="card"><div class="card-h"><h3>Recent transactions</h3><a href="#/app/wallet" class="btn btn-ghost btn-sm">View all</a></div>
      ${table(['ID', 'Description', 'Date', 'Amount'], txs.map(t => [`<span class="muted">${t.id}</span>`, esc(t.note), fdate(t.date), `<b style="color:${t.type === 'credit' ? 'var(--success)' : 'var(--error)'}">${t.type === 'credit' ? '+' : '−'}${inr(t.amount)}</b>`]), 'No transactions yet')}</div>
      <div class="card"><div class="card-h"><h3>Notifications</h3><a href="#/app/notifications" class="btn btn-ghost btn-sm">All</a></div><div class="list">${notes.map(n => `<div class="list-item"><span class="ico">${ic(n.icon)}</span><div><b style="font-size:13px">${esc(n.title)}</b><div class="muted small">${esc(n.body)}</div><div class="muted small">${ago(n.date)}</div></div></div>`).join('') || '<div class="empty">No notifications</div>'}</div></div></div>`;
  },
  profile(u) {
    const P = u.profile;
    return `<div class="ph"><div><h1>My Profile</h1><p>Manage your personal information.</p></div></div>
    <div class="row"><form class="card" id="profForm"><div class="card-h"><h3>Personal information</h3></div>
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:20px">${avatar(u, 72)}<div><label class="btn btn-outline btn-sm" style="cursor:pointer">${ic('camera')}Change photo<input type="file" accept="image/*" id="avatarIn" hidden></label><div class="muted small" style="margin-top:6px">JPG or PNG, max 2 MB</div></div></div>
      <div class="grid2"><div class="field"><label>Full name</label><input class="input" name="name" value="${esc(u.name)}"></div><div class="field"><label>Email</label><input class="input" name="email" value="${esc(u.email)}"></div>
      <div class="field"><label>Mobile</label><input class="input" name="mobile" value="${esc(u.mobile)}"></div><div class="field"><label>Date of birth <span class="muted">(optional)</span></label><input class="input" type="date" name="dob" value="${esc(P.dob)}"></div></div>
      <div class="field"><label>Address</label><input class="input" name="address" value="${esc(P.address)}"></div>
      <div class="grid2"><div class="field"><label>State</label><input class="input" name="state" value="${esc(P.state)}"></div><div class="field"><label>City</label><input class="input" name="city" value="${esc(P.city)}"></div></div>
      <button class="btn btn-primary">${ic('save')}Save changes</button></form>
    <div style="display:flex;flex-direction:column;gap:16px"><div class="card"><div class="card-h"><h3>Account</h3></div><dl class="kv"><dt>User ID</dt><dd><b>${u.uid}</b></dd><dt>Registered</dt><dd>${fdate(u.created)}</dd><dt>Status</dt><dd>${badge(u.status)}</dd><dt>Email</dt><dd>${u.verified ? '<span class="badge b-green">Verified</span>' : '<span class="badge b-yellow">Unverified</span>'}</dd></dl></div>
      <form class="card" id="payoutForm"><div class="card-h"><h3>Payout details</h3>${ic('lock')}</div><p class="muted small" style="margin-bottom:12px">Stored securely; account number is masked.</p>
      <div class="field"><label>Account holder</label><input class="input" name="holder" value="${esc(u.payout.holder || '')}"></div><div class="field"><label>Bank name</label><input class="input" name="bank" value="${esc(u.payout.bank || '')}"></div>
      <div class="grid2"><div class="field"><label>Account no.</label><input class="input" name="acct" placeholder="${esc(u.payout.acct || '')}"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc" value="${esc(u.payout.ifsc || '')}"></div></div>
      <div class="field"><label>UPI ID</label><input class="input" name="upi" value="${esc(u.payout.upi || '')}"></div><button class="btn btn-outline btn-block">Save payout details</button></form></div></div>`;
  },
  package(u) {
    const p = u.pkg && Biz.pkg(u.pkg), pays = DB.d.payments.filter(x => x.uid === u.id);
    const ups = DB.d.packages.filter(x => x.status === 'active' && (!p || x.price > p.price));
    return `<div class="ph"><div><h1>My Package</h1><p>Your membership and upgrade options.</p></div></div>
    ${p ? `<div class="card" style="margin-bottom:16px;background:linear-gradient(135deg,var(--primary-xl),#fff)"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px"><div><span class="badge b-green">${ic('crown')}Active</span><h2 style="font-size:26px;margin:8px 0 2px">${esc(p.name)}</h2><p class="muted">${esc(p.desc)}</p></div>
      <dl class="kv" style="grid-template-columns:auto auto"><dt>Purchase date</dt><dd>${fdate(u.pkgDate)}</dd><dt>Expires</dt><dd>${p.duration === 'Lifetime' ? 'Never (lifetime)' : p.duration}</dd><dt>Amount</dt><dd>${inr(p.price)}</dd><dt>Payment</dt><dd>${badge('success')}</dd></dl></div>
      <ul class="plist" style="flex-direction:row;flex-wrap:wrap;gap:8px 22px;margin-bottom:0">${p.features.map(f => `<li>${ic('check')}${esc(f)}</li>`).join('')}</ul></div>` : `<div class="card empty" style="margin-bottom:16px">${ic('package')}<h3 style="margin:8px 0 4px;color:var(--text)">No active package</h3><p>Choose a package below to unlock courses.</p></div>`}
    ${ups.length ? `<div class="card-h"><h3>${p ? 'Upgrade options' : 'Available packages'}</h3></div><div class="pricing" style="grid-template-columns:repeat(auto-fill,minmax(210px,1fr));margin-bottom:16px">${priceCards(ups).replace(/reveal/g, '')}</div>` : ''}
    <div class="card"><div class="card-h"><h3>Previous purchases</h3></div>${table(['Payment ID', 'Package', 'Amount', 'Date', 'Status'], pays.map(x => [x.id, esc(Biz.pkg(x.pkg).name), inr(x.amount), fdate(x.date), badge(x.status)]), 'No purchases yet')}</div>`;
  },
  courses(u, arg) {
    if (arg) return U.lesson(u, arg);
    const all = DB.d.courses.filter(c => c.published);
    return `<div class="ph"><div><h1>My Courses</h1><p>${u.pkg ? 'Continue where you left off.' : 'Purchase a package to unlock courses.'}</p></div></div>
    <div class="course-grid">${all.map(c => { const has = Biz.hasCourse(u, c.id), pr = Biz.courseProgress(u.id, c);
      return `<div class="course"><div class="thumb" style="background:linear-gradient(135deg,${c.color},${c.color}cc)">${ic(has ? c.icon : 'lock')}<span class="badge">${esc(c.cat)}</span></div><div class="body"><h4>${esc(c.title)}</h4><p class="muted small">${c.lessons.length} lessons · ${c.duration} · ${c.level}</p>
      ${has ? `<div style="display:flex;justify-content:space-between;font-size:12px;margin:12px 0 6px"><span class="muted">Progress</span><b>${pr}%</b></div><div class="progress"><i style="width:${pr}%"></i></div><a href="#/app/courses/${c.id}" class="btn btn-primary btn-sm" style="margin-top:14px">${pr ? 'Continue learning' : 'Start course'}</a>`
        : `<a href="#/app/package" class="btn btn-outline btn-sm" style="margin-top:14px">${ic('lock')}Upgrade to unlock</a>`}</div></div>`; }).join('')}</div>`;
  },
  lesson(u, arg) {
    const [cid, lid] = arg.split('/'), c = Biz.course(cid);
    if (!c) return '<div class="empty">Course not found</div>';
    if (!Biz.hasCourse(u, cid)) return `<div class="card empty">${ic('lock')}<h3 style="margin:8px 0;color:var(--text)">This course is locked</h3><p>Your package does not include ${esc(c.title)}.</p><a href="#/app/package" class="btn btn-primary" style="margin-top:12px">View upgrade options</a></div>`;
    const pr = DB.d.progress[u.id] || {}, L = c.lessons.find(l => l.id === lid) || c.lessons.find(l => !pr[l.id]) || c.lessons[0], idx = c.lessons.indexOf(L);
    return `<div class="ph"><div><a href="#/app/courses" class="muted small" style="display:inline-flex;gap:6px">${ic('arrow-left')}My Courses</a><h1>${esc(c.title)}</h1><p>Lesson ${idx + 1} of ${c.lessons.length} · ${Biz.courseProgress(u.id, c)}% complete</p></div></div>
    <div class="lesson-layout"><div><div class="video"><div class="play" id="playBtn">${ic('play')}</div><div style="position:absolute;bottom:14px;left:16px;font-size:13px;opacity:.8">${esc(L.title)} · ${L.dur}</div></div>
      <div class="card" style="margin-top:14px"><h3 style="font-size:16px">${esc(L.title)}</h3><p class="muted" style="margin:6px 0 14px">In this lesson you’ll learn the key ideas of “${esc(L.title.toLowerCase())}” for ${esc(c.title)}, with a practical walkthrough you can follow along.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-primary" id="markDone" data-l="${L.id}" data-next="${c.lessons[idx + 1] ? c.lessons[idx + 1].id : ''}">${ic(pr[L.id] ? 'check-check' : 'check')}${pr[L.id] ? 'Completed' : 'Mark as complete'}</button>
      <button class="btn btn-outline" onclick="toast('Resource download started (demo)')">${ic('download')}Lesson resources (PDF)</button></div></div></div>
      <div class="card" style="padding:12px"><div class="card-h" style="padding:6px"><h3>Lessons</h3><span class="badge">${c.lessons.filter(l => pr[l.id]).length}/${c.lessons.length}</span></div>
      ${c.lessons.map((l, i) => `<a href="#/app/courses/${c.id}/${l.id}" class="lesson ${l.id === L.id ? 'on' : ''}"><span class="ck ${pr[l.id] ? 'done' : ''}">${pr[l.id] ? ic('check') : i + 1}</span><div style="flex:1">${esc(l.title)}</div><span class="muted small">${l.dur}</span></a>`).join('')}</div></div>`;
  },
  referrals(u) {
    const refs = Biz.referrals(u.id), conv = refs.filter(r => r.pkg);
    return `<div class="ph"><div><h1>My Referrals</h1><p>Share your link. You earn only when a referral buys a package.</p></div></div>
    <div class="row"><div class="card"><div class="card-h"><h3>Your referral code</h3></div><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="ref-code">${u.ref}</span><button class="btn btn-primary btn-sm" data-copy="${u.ref}">${ic('copy')}Copy</button></div>
      <div class="ref-box" style="margin-top:12px"><code>${refLink(u)}</code><button class="btn btn-primary btn-sm" data-copy="${refLink(u)}">${ic('copy')}Copy link</button></div>
      <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><a class="btn btn-outline btn-sm" target="_blank" href="https://wa.me/?text=${encodeURIComponent('Learn digital marketing with me: ' + refLink(u))}">${ic('message-circle')}WhatsApp</a><button class="btn btn-outline btn-sm" data-copy="${refLink(u)}">${ic('share-2')}Share</button></div></div>
      <div class="card">${donut([{ l: 'Converted', v: conv.length, c: '#10B981' }, { l: 'Pending', v: refs.length - conv.length, c: '#F59E0B' }])}</div></div>
    <div class="stats" style="grid-template-columns:repeat(3,1fr)">${stat('Total referrals', refs.length, 'users')}${stat('Successful conversions', conv.length, 'check-circle')}${stat('Pending referrals', refs.length - conv.length, 'clock')}</div>
    <div class="card"><div class="card-h"><h3>Referral list</h3></div>${table(['Member', 'Registered', 'Package', 'Status'], refs.map(r => [`<div class="uline">${avatar(r)}<div><b>${esc(r.name)}</b><div class="muted small">${r.uid}</div></div></div>`, fdate(r.created), r.pkg ? esc(Biz.pkg(r.pkg).name) : '<span class="muted">—</span>', badge(r.pkg ? 'converted' : 'registered')]), 'No referrals yet — share your link to get started')}</div>`;
  },
  commissions(u, a, q) {
    const st = q.status || 'all', list = DB.d.commissions.filter(c => c.uid === u.id && (st === 'all' || c.status === st));
    return `<div class="ph"><div><h1>Commission History</h1><p>Commissions from your direct referrals’ verified purchases.</p></div></div>
    <div class="tabs">${['all', 'pending', 'approved', 'paid', 'reversed'].map(s => `<a class="tab ${s === st ? 'on' : ''}" href="#/app/commissions?status=${s}">${s[0].toUpperCase() + s.slice(1)}</a>`).join('')}</div>
    ${table(['Transaction ID', 'Referral', 'Type', 'Package', 'Amount', 'Date', 'Status'], list.map(c => { const r = Biz.user(c.from); return [c.id, r ? esc(r.name) + `<div class="muted small">${r.uid}</div>` : '—', c.type, esc(Biz.pkg(c.pkg).name), `<b>${inr(c.amount)}</b>`, fdate(c.date), badge(c.status)]; }), 'No commissions in this status')}`;
  },
  wallet(u) {
    const w = Biz.wallet(u.id), L = DB.d.ledger.filter(t => t.uid === u.id).sort((a, b) => new Date(b.date) - new Date(a.date));
    return `<div class="ph"><div><h1>My Wallet</h1><p>Balance is calculated from an auditable ledger — it can’t be edited directly.</p></div><div class="acts"><a href="#/app/withdrawals" class="btn btn-primary">${ic('landmark')}Withdraw</a></div></div>
    <div class="stats">${money('Available balance', w.available, 'wallet', 'Ready to withdraw', true)}${money('Pending balance', w.pending, 'clock', 'In hold period')}${money('Total earnings', w.earned, 'trending-up')}${money('Total withdrawals', w.withdrawn, 'banknote')}</div>
    <div class="card"><div class="card-h"><h3>Transaction ledger</h3><button class="btn btn-outline btn-sm" id="expLedger">${ic('download')}Export CSV</button></div>
    ${table(['Ledger ID', 'Description', 'Type', 'Date', 'Amount'], L.map(t => [`<span class="muted">${t.id}</span>`, esc(t.note), badge(t.type === 'credit' ? 'Credit' : 'Debit').replace('badge ', 'badge ' + (t.type === 'credit' ? 'b-green ' : 'b-red ')), ftime(t.date), `<b style="color:${t.type === 'credit' ? 'var(--success)' : 'var(--error)'}">${t.type === 'credit' ? '+' : '−'}${inr(t.amount)}</b>`]), 'No transactions yet')}</div>`;
  },
  withdrawals(u) {
    const w = Biz.wallet(u.id), min = DB.d.settings.minWithdraw, list = DB.d.withdrawals.filter(x => x.uid === u.id).sort((a, b) => new Date(b.date) - new Date(a.date));
    const hasPayout = u.payout && (u.payout.acct || u.payout.upi);
    return `<div class="ph"><div><h1>Withdrawals</h1><p>Request a payout to your bank account or UPI.</p></div></div>
    <div class="row"><form class="card" id="wdForm"><div class="card-h"><h3>New withdrawal request</h3></div>
      <div class="stats" style="grid-template-columns:1fr 1fr;margin-bottom:14px">${money('Available', w.available, 'wallet', '', true)}${money('Minimum', min, 'info')}</div>
      <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" min="${min}" placeholder="Enter amount"></div>
      <div class="field"><label>Payout method</label><select class="input" name="method">${u.payout.acct ? `<option value="bank">Bank · ${esc(u.payout.bank)} ${esc(u.payout.acct)}</option>` : ''}${u.payout.upi ? `<option value="upi">UPI · ${esc(u.payout.upi)}</option>` : ''}${!hasPayout ? '<option value="">No payout method saved</option>' : ''}</select></div>
      ${!hasPayout ? `<div class="notice" style="margin-bottom:12px">${ic('alert-triangle')}<span>Add payout details in <a href="#/app/profile" style="text-decoration:underline">My Profile</a> first.</span></div>` : ''}
      <button class="btn btn-primary btn-block" ${!hasPayout ? 'disabled' : ''}>${ic('send')}Submit request</button><p class="muted small" style="margin-top:10px">Requests are verified by our finance team, usually within 2–3 working days.</p></form>
      <div class="card"><div class="card-h"><h3>Status guide</h3></div><div class="list">${[['pending', 'Request received, waiting for review'], ['approved', 'Verified by finance team'], ['processing', 'Transfer initiated'], ['paid', 'Money sent — reference added'], ['rejected', 'Amount returned to wallet']].map(([s, d]) => `<div class="list-item">${badge(s)}<span class="muted small" style="padding-top:2px">${d}</span></div>`).join('')}</div></div></div>
    <div class="card"><div class="card-h"><h3>Request history</h3></div>${table(['Request ID', 'Amount', 'Requested', 'Status', 'Reference / Reason'], list.map(x => [x.id, `<b>${inr(x.amount)}</b>`, fdate(x.date), badge(x.status), x.payref || (x.reason ? `<span style="color:var(--error)">${esc(x.reason)}</span>` : '<span class="muted">—</span>')]), 'No withdrawal requests yet')}</div>`;
  },
  payments(u) {
    const list = DB.d.payments.filter(x => x.uid === u.id);
    return `<div class="ph"><div><h1>Payment History</h1><p>All your package payments and invoices.</p></div></div>
    ${table(['Payment ID', 'Package', 'Amount', 'Method', 'Date', 'Status', 'Invoice'], list.map(x => [`${x.id}<div class="muted small">${x.rzp}</div>`, esc(Biz.pkg(x.pkg).name), `<b>${inr(x.amount)}</b>`, x.method, fdate(x.date), badge(x.status), x.status === 'success' ? `<button class="btn btn-outline btn-sm" data-inv="${x.id}">${ic('file-text')}Invoice</button>` : '—']), 'No payments yet')}`;
  },
  notifications(u) {
    const list = DB.d.notifications.filter(n => n.uid === u.id || n.uid === null);
    return `<div class="ph"><div><h1>Notifications</h1><p>${list.filter(n => !n.read).length} unread</p></div><div class="acts"><button class="btn btn-outline" id="markAll">${ic('check-check')}Mark all as read</button></div></div>
    <div class="card"><div class="list">${list.map(n => `<div class="list-item ${n.read ? '' : 'unread'}"><span class="ico">${ic(n.icon)}</span><div style="flex:1"><b style="font-size:13.5px">${esc(n.title)}</b><div class="muted">${esc(n.body)}</div></div><span class="muted small">${ago(n.date)}</span></div>`).join('') || '<div class="empty">No notifications</div>'}</div></div>`;
  },
  support(u, arg) {
    const mine = DB.d.tickets.filter(t => t.uid === u.id);
    if (arg) { const t = mine.find(x => x.id === arg); if (!t) return 'Not found';
      return `<div class="ph"><div><a href="#/app/support" class="muted small" style="display:inline-flex;gap:6px">${ic('arrow-left')}Support</a><h1>${esc(t.subject)}</h1><p>${t.id} · ${t.cat} · ${badge(t.status)}</p></div></div>
      <div class="card">${t.messages.map(m => `<div class="ticket-msg ${m.by === 'user' ? 'me' : ''}"><div class="small" style="font-weight:600">${m.by === 'user' ? 'You' : 'Support team'} · <span class="muted">${ftime(m.date)}</span></div>${esc(m.text)}</div>`).join('')}
      <form id="replyForm" data-t="${t.id}" style="display:flex;gap:8px;margin-top:14px"><input class="input" name="text" placeholder="Write a reply…"><button class="btn btn-primary">${ic('send')}</button></form></div>`; }
    return `<div class="ph"><div><h1>Support</h1><p>Raise a ticket and track replies.</p></div><div class="acts"><button class="btn btn-primary" id="newTicket">${ic('plus')}New ticket</button></div></div>
    ${table(['Ticket', 'Subject', 'Category', 'Created', 'Status', ''], mine.map(t => [t.id, esc(t.subject), t.cat, fdate(t.date), badge(t.status), `<a href="#/app/support/${t.id}" class="btn btn-outline btn-sm">Open</a>`]), 'No tickets yet')}`;
  },
  settings(u) {
    const tg = (k, l, d) => `<div class="list-item" style="align-items:center"><div style="flex:1"><b style="font-size:13.5px">${l}</b><div class="muted small">${d}</div></div><label class="switch"><input type="checkbox" data-pref="${k}" ${u.prefs[k] ? 'checked' : ''}><span></span></label></div>`;
    return `<div class="ph"><div><h1>Settings</h1><p>Security, notifications and sessions.</p></div></div>
    <div class="row eq"><form class="card" id="pwForm"><div class="card-h"><h3>Change password</h3></div>${pw('old', 'Current password')}${pw('pass', 'New password')}${pw('pass2', 'Confirm new password')}<button class="btn btn-primary">Update password</button></form>
    <div class="card"><div class="card-h"><h3>Notification preferences</h3></div><div class="list">${tg('email', 'Email notifications', 'Payments, commissions and account updates')}${tg('sms', 'SMS alerts', 'Important security alerts by SMS')}${tg('referral', 'Referral alerts', 'When someone registers with your link')}${tg('commission', 'Commission updates', 'Approvals, reversals and payouts')}</div></div></div>
    <div class="row eq"><div class="card"><div class="card-h"><h3>Active sessions</h3><button class="btn btn-danger btn-sm" id="logoutAll">Logout other devices</button></div><div class="list">
      <div class="list-item"><span class="ico">${ic('monitor')}</span><div style="flex:1"><b style="font-size:13px">Chrome on Windows</b><div class="muted small">Hyderabad · This device</div></div><span class="badge b-green">Active</span></div>
      <div class="list-item" id="otherSess"><span class="ico">${ic('smartphone')}</span><div style="flex:1"><b style="font-size:13px">Android app</b><div class="muted small">Hyderabad · 2 days ago</div></div></div></div></div>
    <div class="card"><div class="card-h"><h3>Account security</h3></div><div class="list">${tg('twofa', 'Two-step verification', 'Ask for OTP on new device login')}<div class="list-item"><div style="flex:1"><b style="font-size:13.5px">Login email</b><div class="muted small">${esc(u.email)}</div></div><span class="badge b-green">Verified</span></div></div></div></div>`;
  },
};
const refLink = u => location.origin + location.pathname + '#/register?ref=' + u.ref;

function invoice(pid) {
  const x = DB.d.payments.find(p => p.id === pid), u = Biz.user(x.uid), p = Biz.pkg(x.pkg), gst = DB.d.settings.gst, base = Math.round(x.amount / (1 + gst / 100));
  modal({ title: 'Invoice ' + x.id.replace('PAY', 'INV'), lg: true, body: `<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:18px">${LOGO()}<div style="text-align:right" class="small"><b>Tax invoice</b><div class="muted">${fdate(x.date)}</div></div></div>
    <div class="grid2 small" style="margin-bottom:16px"><div><div class="muted">Billed to</div><b>${esc(u.name)}</b><div>${esc(u.email)}</div><div>${esc(u.mobile)}</div></div><div><div class="muted">From</div><b>${esc(C().brand)}</b><div>${esc(C().address)}</div></div></div>
    ${table(['Item', 'Amount'], [[esc(p.name) + ' membership', inr(base)], ['GST ' + gst + '%', inr(x.amount - base)], ['<b>Total paid</b>', `<b>${inr(x.amount)}</b>`]])}
    <p class="muted small" style="margin-top:12px">Razorpay payment ID: ${x.rzp} · Order: ${x.order} · Method: ${x.method}</p>`, foot: `<button class="btn btn-outline" data-close>Close</button><button class="btn btn-primary" onclick="window.print()">${ic('printer')}Print / Save PDF</button>` });
}

function bindUser(page, u) {
  $$('[data-copy]').forEach(b => b.onclick = () => copy(b.dataset.copy));
  $$('[data-buy]').forEach(b => b.onclick = () => buyPackage(b.dataset.buy)); centerFeatured();
  $$('[data-inv]').forEach(b => b.onclick = () => invoice(b.dataset.inv));
  const f = id => $('#' + id);
  if (f('profForm')) {
    f('avatarIn').onchange = e => { const file = e.target.files[0]; if (!file) return; if (file.size > 2e6) return toast('Image must be under 2 MB', 'bad'); const r = new FileReader(); r.onload = () => { u.profile.avatar = r.result; DB.save(); toast('Photo updated'); render(); }; r.readAsDataURL(file); };
    f('profForm').onsubmit = e => { e.preventDefault(); const v = formData(e.target); clearErr(e.target);
      if (!/^\S+@\S+\.\S+$/.test(v.email)) return fieldErr(e.target, 'email', 'Invalid email'); if (DB.d.users.some(x => x.id !== u.id && x.email === v.email)) return fieldErr(e.target, 'email', 'Email in use');
      if (!/^[6-9]\d{9}$/.test(v.mobile)) return fieldErr(e.target, 'mobile', 'Invalid mobile');
      Object.assign(u, { name: v.name, email: v.email, mobile: v.mobile }); Object.assign(u.profile, { dob: v.dob, address: v.address, state: v.state, city: v.city }); DB.save(); toast('Profile saved'); render(); };
    if (f('payoutForm')) f('payoutForm').onsubmit = e => { e.preventDefault(); const v = formData(e.target); clearErr(e.target);
      if (v.ifsc && !/^[A-Z]{4}0[A-Z0-9]{6}$/i.test(v.ifsc)) return fieldErr(e.target, 'ifsc', 'Invalid IFSC');
      if (v.upi && !/^[\w.-]+@[\w]+$/.test(v.upi)) return fieldErr(e.target, 'upi', 'Invalid UPI ID');
      u.payout = { holder: v.holder, bank: v.bank, ifsc: v.ifsc.toUpperCase(), upi: v.upi, acct: v.acct ? 'XXXXXX' + v.acct.slice(-4) : u.payout.acct }; DB.save(); toast('Payout details saved securely'); render(); };
  }
  if (f('markDone')) { f('playBtn').onclick = () => toast('Video player (demo) — connect your video URL'); f('markDone').onclick = e => { const b = e.currentTarget; (DB.d.progress[u.id] = DB.d.progress[u.id] || {})[b.dataset.l] = 1; DB.save(); toast('Lesson completed'); const cid = location.hash.split('/')[3]; b.dataset.next ? go(`#/app/courses/${cid}/${b.dataset.next}`) : render(); }; }
  if (f('expLedger')) f('expLedger').onclick = () => csv('wallet-ledger', [['ID', 'Description', 'Type', 'Date', 'Amount'], ...DB.d.ledger.filter(t => t.uid === u.id).map(t => [t.id, t.note, t.type, t.date, t.amount])]);
  if (f('wdForm')) f('wdForm').onsubmit = e => { e.preventDefault(); const v = formData(e.target), amt = Math.floor(+v.amount), w = Biz.wallet(u.id), min = DB.d.settings.minWithdraw; clearErr(e.target);
    if (!amt || amt < min) return fieldErr(e.target, 'amount', 'Minimum withdrawal is ' + inr(min)); if (amt > w.available) return fieldErr(e.target, 'amount', 'Amount exceeds available balance (' + inr(w.available) + ')');
    if (DB.d.withdrawals.some(x => x.uid === u.id && x.status === 'pending')) return fieldErr(e.target, 'amount', 'You already have a pending request');
    confirmBox(`Withdraw <b>${inr(amt)}</b> to your ${v.method === 'upi' ? 'UPI' : 'bank account'}?`, () => {
      const id = 'WD' + (3000 + DB.d.withdrawals.length + 1); DB.d.withdrawals.unshift({ id, uid: u.id, amount: amt, status: 'pending', date: new Date().toISOString(), payref: '', reason: '', method: v.method });
      DB.d.ledger.push({ id: 'TX' + (9000 + DB.d.ledger.length), uid: u.id, type: 'debit', amount: amt, note: 'Withdrawal ' + id, date: new Date().toISOString() });
      Biz.notify(u.id, 'Withdrawal requested', inr(amt) + ' withdrawal is under review.', 'wallet'); DB.save(); toast('Withdrawal request submitted'); render(); }); };
  if (f('markAll')) f('markAll').onclick = () => { DB.d.notifications.forEach(n => { if (n.uid === u.id || n.uid === null) n.read = true; }); DB.save(); toast('All marked as read'); render(); };
  if (f('newTicket')) f('newTicket').onclick = () => { const m = modal({ title: 'New support ticket', body: `<form id="tkF"><div class="field"><label>Subject</label><input class="input" name="subject"></div><div class="field"><label>Category</label><select class="input" name="cat"><option>Account</option><option>Payments</option><option>Courses</option><option>Affiliate</option><option>Withdrawals</option></select></div><div class="field"><label>Message</label><textarea class="input" name="text"></textarea></div></form>`, foot: `<button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary" id="tkS">Submit</button>` });
    $('#tkS', m).onclick = () => { const v = formData($('#tkF', m)); if (!v.subject || !v.text) return toast('Fill subject and message', 'bad'); DB.d.tickets.unshift({ id: 'TK' + (1030 + DB.d.tickets.length), uid: u.id, subject: v.subject, cat: v.cat, status: 'open', date: new Date().toISOString(), messages: [{ by: 'user', text: v.text, date: new Date().toISOString() }] }); DB.save(); closeModal(); toast('Ticket created'); render(); }; };
  if (f('replyForm')) f('replyForm').onsubmit = e => { e.preventDefault(); const v = formData(e.target); if (!v.text) return; const t = DB.d.tickets.find(x => x.id === e.target.dataset.t); t.messages.push({ by: 'user', text: v.text, date: new Date().toISOString() }); t.status = 'open'; DB.save(); render(); };
  if (f('pwForm')) { bindEyes(); f('pwForm').onsubmit = e => { e.preventDefault(); const v = formData(e.target); clearErr(e.target); if (v.old !== u.pass) return fieldErr(e.target, 'old', 'Current password is incorrect'); if ((v.pass || '').length < 6) return fieldErr(e.target, 'pass', 'Minimum 6 characters'); if (v.pass !== v.pass2) return fieldErr(e.target, 'pass2', 'Passwords do not match'); u.pass = v.pass; DB.save(); e.target.reset(); toast('Password updated'); }; }
  $$('[data-pref]').forEach(i => i.onchange = () => { u.prefs[i.dataset.pref] = i.checked; DB.save(); toast('Preference saved'); });
  if (f('logoutAll')) f('logoutAll').onclick = () => { const o = f('otherSess'); if (o) { o.remove(); toast('Other sessions logged out'); } };
}
