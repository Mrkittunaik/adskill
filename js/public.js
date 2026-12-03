/* ===== Public website + Auth pages ===== */
const C = () => DB.d.content;
const LOGO = () => `<a href="#/" class="logo"><span class="logo-mark">${ic('rocket')}</span>${esc(C().brand)}</a>`;
const NAV = [['#/', 'Home'], ['#/about', 'About'], ['#/packages', 'Packages'], ['#/courses', 'Courses'], ['#/affiliate', 'Affiliate Program'], ['#/contact', 'Contact']];

function publicShell(inner, route) {
  const u = Session.user();
  const act = h => (h === '#/' ? route === '' : route.startsWith(h.slice(2))) ? 'active' : '';
  return `
  <header class="nav nav-float ${route === '' ? 'on-hero' : ''}"><div class="container nav-pill">${LOGO()}
    <nav class="nav-links"><span class="nav-ind"></span>${NAV.map(([h, l]) => `<a href="${h}" class="${act(h)}">${l}</a>`).join('')}</nav>
    <div class="nav-cta">${u ? `<a href="#/app" class="btn btn-dark btn-pill">${ic('layout-dashboard')}Dashboard</a>` : `<a href="#/login" class="btn btn-ghost btn-pill">Login</a><a href="#/register" class="btn btn-dark btn-pill">Get started</a>`}</div>
    <span class="nav-theme" style="margin-left:8px">${Theme.btn()}</span><button class="burger" id="burger" aria-label="Menu">${ic('menu')}</button></div></header>
  <div class="mnav" id="mnav"><div class="ov" data-mclose></div><div class="panel">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">${LOGO()}<button class="icon-btn" data-mclose>${ic('x')}</button></div>
    ${NAV.map(([h, l], i) => `<a class="l ${act(h)}" href="${h}">${ic(['home', 'info', 'package', 'book-open', 'share-2', 'mail'][i])}${l}</a>`).join('')}
    <div style="margin-top:auto;display:flex;flex-direction:column;gap:8px">${u ? `<a href="#/app" class="btn btn-primary btn-block">Dashboard</a>` : `<a href="#/login" class="btn btn-outline btn-block">Login</a><a href="#/register" class="btn btn-primary btn-block">Create account</a>`}
    <a href="#/admin-login" class="btn btn-ghost btn-block small">${ic('shield')}Admin Login</a></div></div></div>
  <main class="${route === '' ? 'main-home' : 'main-page'}">${inner}</main>
  <footer class="site"><div class="container"><div class="fgrid">
    <div>${LOGO()}<p class="muted" style="margin:12px 0;max-width:280px">${esc(C().footer)}</p>
      <div class="muted small" style="display:flex;flex-direction:column;gap:6px"><span style="display:flex;gap:8px">${ic('mail')}${esc(C().email)}</span><span style="display:flex;gap:8px">${ic('phone')}${esc(C().phone)}</span></div></div>
    <div><h5>Platform</h5><a href="#/packages">Packages</a><a href="#/courses">Courses</a><a href="#/affiliate">Affiliate Program</a><a href="#/register">Create account</a></div>
    <div><h5>Company</h5><a href="#/about">About us</a><a href="#/contact">Contact</a><a href="#/help">Help Center</a><a href="#/login">Member login</a></div>
    <div><h5>Legal</h5><a href="#/privacy">Privacy Policy</a><a href="#/terms">Terms & Conditions</a><a href="#/terms">Refund Policy</a>
      <h5 style="margin-top:18px">Staff</h5><a href="#/admin-login" class="admin-link">${ic('shield-check')}Admin Login</a></div>
  </div><div class="fbottom"><span>© ${new Date().getFullYear()} ${esc(C().brand)}. All rights reserved.</span><span>Earnings are not guaranteed and depend on genuine sales.</span></div></div></footer>`;
}
let navScrollBound = false;
function navFx() {
  const nav = $('.nav-float'); if (!nav) return;
  const on = () => nav.classList.toggle('scrolled', scrollY > 24); on();
  if (!navScrollBound) { navScrollBound = true; addEventListener('scroll', () => { const n = $('.nav-float'); if (n) n.classList.toggle('scrolled', scrollY > 24);
    const pv = $('#h2Preview'); if (pv) { const r = pv.getBoundingClientRect(), t = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight * .7))); pv.style.setProperty('--tilt', (18 - 18 * t).toFixed(2) + 'deg'); pv.style.setProperty('--sc', (.92 + .08 * t).toFixed(3)); } }, { passive: true }); }
  const links = $('.nav-links', nav), ind = $('.nav-ind', nav); if (!links || !ind) return;
  const moveTo = a => { if (!a) { ind.style.opacity = 0; return; } ind.style.opacity = 1; ind.style.width = a.offsetWidth + 'px'; ind.style.transform = `translateX(${a.offsetLeft}px)`; };
  const act = $('a.active', links); requestAnimationFrame(() => { ind.style.transition = 'none'; moveTo(act); requestAnimationFrame(() => ind.style.transition = ''); });
  $$('a', links).forEach(a => a.addEventListener('mouseenter', () => moveTo(a))); links.addEventListener('mouseleave', () => moveTo(act));
  dispatchEvent(new Event('scroll'));
}
function bindPublic() {
  navFx();
  const m = $('#mnav'); if (!m) return;
  $('#burger').onclick = () => m.classList.add('open');
  $$('[data-mclose], .mnav a', m).forEach(x => x.addEventListener('click', () => m.classList.remove('open')));
  $$('.faq-q').forEach(q => q.onclick = () => q.parentElement.classList.toggle('open'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal').forEach(r => io.observe(r));
  $$('[data-buy]').forEach(b => b.onclick = () => buyPackage(b.dataset.buy));
  centerFeatured();
  $$('.testis').forEach(t => t.classList.add('swipe'));
}
/* on phones, auto-scroll each plan row so the recommended plan sits in the centre */
function centerFeatured() {
  $$('.pricing').forEach(row => { const f = row.querySelector('.price-card.featured'); if (!f || row.scrollWidth <= row.clientWidth) return;
    const go = () => row.scrollTo({ left: f.offsetLeft - (row.clientWidth - f.offsetWidth) / 2, behavior: 'smooth' });
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { go(); io.disconnect(); } }, { threshold: .4 }); io.observe(row); requestAnimationFrame(() => row.scrollLeft = f.offsetLeft - (row.clientWidth - f.offsetWidth) / 2); });
}

const pageHead = (title, sub, crumb) => `<section class="page-head"><div class="container page-anim"><div class="crumbs"><a href="#/">Home</a> / ${crumb || title}</div><h1>${title}</h1><p>${sub}</p></div></section>`;

function priceCards(list) {
  /* put the recommended (featured) plan in the middle */
  const f = list.find(p => p.featured);
  if (f && list.length > 1) { const rest = list.filter(p => p !== f), mid = Math.floor(list.length / 2); list = [...rest.slice(0, mid), f, ...rest.slice(mid)]; }
  return list.map((p, i) => `<div class="price-card ${p.featured ? 'featured' : ''} reveal" style="transition-delay:${i * 70}ms">${p.featured ? `<span class="tag">${ic('star')}Recommended</span>` : ''}
    <h4>${esc(p.name)}</h4><p class="desc">${esc(p.desc)}</p><div class="price">${inr(p.price)}</div><small class="muted">${esc(p.duration)} access · ${p.courses.length} courses</small>
    <ul class="plist">${p.features.map(f => `<li>${ic('check')}${esc(f)}</li>`).join('')}</ul>
    <button class="btn ${p.featured ? 'btn-primary' : 'btn-outline'} btn-block" data-buy="${p.id}">Buy now</button></div>`).join('');
}
const activePkgs = () => DB.d.packages.filter(p => p.status === 'active');

function courseCard(c, locked = false, link = '') {
  return `<div class="course reveal"><div class="thumb" style="background:linear-gradient(135deg,${c.color},${c.color}cc)">${ic(c.icon)}<span class="badge">${esc(c.cat)}</span></div>
  <div class="body"><h4>${esc(c.title)}</h4><p class="muted small">${esc(c.desc)}</p>
  <div class="meta"><span>${ic('signal')}${c.level}</span><span>${ic('clock')}${c.duration}</span><span>${ic('play-circle')}${c.lessons.length} lessons</span></div>
  ${link ? `<a href="${link}" class="btn ${locked ? 'btn-outline' : 'btn-primary'} btn-sm" style="margin-top:12px">${locked ? ic('lock') + 'Login to access' : 'Continue'}</a>` : ''}</div></div>`;
}

/* ----- Live payouts: auto-scrolling strip + popup ----- */
const actAvatar = (u, s = 40) => u.profile && u.profile.avatar ? `<img src="${u.profile.avatar}" class="av" style="width:${s}px;height:${s}px">` : `<span class="av" style="width:${s}px;height:${s}px">${initials(u.name)}</span>`;
const actCard = x => `<div class="pay-card">${actAvatar(x.u)}<div class="pc-b"><b>${esc(x.name)}</b> <span class="muted">· ${esc(x.city)}</span><div class="small">${x.kind === 'join' ? `${ic('sparkles')} ${esc(x.text)}` : `<span class="amt">${inr(x.amount)}</span> ${x.kind === 'withdrawal' ? 'payout received' : 'commission'}`}</div><div class="muted small">${ago(x.date)}</div></div><span class="pc-ic ${x.kind}">${ic(x.kind === 'withdrawal' ? 'banknote' : x.kind === 'join' ? 'user-check' : 'indian-rupee')}</span></div>`;
function payoutStrip() {
  const a = Biz.activity(); if (a.length < 3) return '';
  const row1 = a.filter((_, i) => i % 2 === 0), row2 = a.filter((_, i) => i % 2 === 1);
  return `<section class="section live"><div class="container"><div class="sec-head reveal"><span class="eyebrow"><span class="live-dot"></span>Live activity</span><h2>Recent payouts from our members</h2><p>Real, verified withdrawals and commissions. Names shortened for privacy. Results vary and are not guaranteed.</p></div></div>
    <div class="marquee"><div class="mq-track">${row1.map(actCard).join('')}${row1.map(actCard).join('')}</div></div>
    <div class="marquee rev"><div class="mq-track">${row2.map(actCard).join('')}${row2.map(actCard).join('')}</div></div>
    <div class="container center" style="margin-top:22px"><span class="badge">${ic('shield-check')} ${inr(a.filter(x => x.kind === 'withdrawal').reduce((s, x) => s + x.amount, 0))} paid out to members · ${a.filter(x => x.kind === 'withdrawal').length} payouts</span></div></section>`;
}
let popTimer = null, popIdx = 0;
function startPayoutPopups() {
  stopPayoutPopups(); if (sessionStorage.getItem('gp_pop_off')) return;
  const a = Biz.activity(); if (!a.length) return;
  const show = () => {
    if (!location.hash.match(/^#?\/?(about|packages|courses|affiliate|contact|help)?(\?.*)?$/) && location.hash !== '') return;
    const x = a[popIdx++ % a.length]; let el = $('#payPop');
    if (!el) { el = document.createElement('div'); el.id = 'payPop'; document.body.appendChild(el); }
    el.className = 'pay-pop'; el.innerHTML = `${actAvatar(x.u, 44)}<div class="pc-b"><div><b>${esc(x.name)}</b> from ${esc(x.city)}</div><div class="small">${x.kind === 'join' ? esc(x.text) : `${x.kind === 'withdrawal' ? 'received a payout of' : 'earned a commission of'} <span class="amt">${inr(x.amount)}</span>`}</div><div class="muted small">${ic('badge-check')} Verified · ${ago(x.date)}</div></div><button class="pp-x" aria-label="Hide">${ic('x')}</button>`;
    icons(); requestAnimationFrame(() => el.classList.add('show'));
    el.querySelector('.pp-x').onclick = () => { el.classList.remove('show'); sessionStorage.setItem('gp_pop_off', 1); stopPayoutPopups(); };
    setTimeout(() => el.classList.remove('show'), 5000);
  };
  setTimeout(show, 3500); popTimer = setInterval(show, 11000);
}
function stopPayoutPopups() { clearInterval(popTimer); popTimer = null; const el = $('#payPop'); if (el) el.classList.remove('show'); }

/* ----- Pages ----- */
const Public = {
  home() {
    const skills = [['megaphone', 'Meta Ads'], ['search', 'Google Ads'], ['trending-up', 'SEO'], ['youtube', 'YouTube'], ['pen-tool', 'Content'], ['palette', 'Canva Design'], ['mail', 'Email Marketing'], ['filter', 'Sales Funnels'], ['briefcase', 'Freelancing'], ['bar-chart-3', 'Analytics']];
    return `
    <section class="hero2">
      <div class="h2-bg"><span class="h2-glow g1"></span><span class="h2-glow g2"></span><span class="h2-grid"></span></div>
      ${[['megaphone', '#1877F2', 't1'], ['search', '#EA4335', 't2'], ['youtube', '#FF0000', 't3'], ['mail', '#7C3AED', 't4'], ['trending-up', '#10B981', 't5'], ['palette', '#F59E0B', 't6']].map(([i, c, k], n) => `<span class="h2-tile ${k}" style="--c:${c};--d:${n * 0.12 + 0.3}s">${ic(i)}</span>`).join('')}
      <div class="container h2-inner">
        ${C().banner ? `<a href="#/courses" class="h2-ann"><span class="h2-new">New</span>${esc(C().banner.replace(/^\S*\s*New:\s*/, ''))}${ic('arrow-right')}</a>` : ''}
        <h1>${esc(C().heroTitle)}<span class="grad">${esc(C().heroAccent)}</span></h1>
        <p class="lead">${esc(C().heroSub)}</p>
        <div class="h2-ctas"><a href="#/register" class="btn btn-dark btn-pill btn-xl">Get started<span class="b-arrow">${ic('arrow-right')}</span></a><a href="#/packages" class="btn btn-white btn-pill btn-xl">Explore packages</a></div>
        <div class="h2-trust">${[['infinity', 'Lifetime access'], ['award', 'Certificates'], ['shield-check', 'Verified payouts']].map(([i, t]) => `<span>${ic(i)}${t}</span>`).join('')}</div>
      </div>
      <div class="container"><div class="h2-preview" id="h2Preview"><div class="pv-bar"><i></i><i></i><i></i><span>growthpilot.in/dashboard</span></div>
        <div class="pv-body"><aside class="pv-side"><div class="pv-logo"><span class="logo-mark">${ic('rocket')}</span>GrowthPilot</div>${['layout-dashboard', 'book-open', 'share-2', 'wallet', 'landmark', 'settings'].map((i, k) => `<div class="pv-l ${k ? '' : 'on'}">${ic(i)}<i style="width:${[64, 52, 58, 44, 60, 48][k]}%"></i></div>`).join('')}</aside>
        <div class="pv-main"><div class="pv-h"><b>Welcome back, Ravi 👋</b><span class="pv-pill">${ic('crown')}Ads Supreme</span></div>
          <div class="pv-stats">${[['Courses', '6', 'book-open'], ['Referrals', '8', 'users'], ['Earned', '₹6,610', 'indian-rupee'], ['Balance', '₹2,110', 'wallet']].map(([l, v, i], k) => `<div class="pv-s ${k === 3 ? 'hl' : ''}"><span>${ic(i)}</span><small>${l}</small><b>${v}</b></div>`).join('')}</div>
          <div class="pv-chart"><div class="pv-ch"><b>Learning progress</b><small>Last 6 months</small></div><svg viewBox="0 0 400 110" preserveAspectRatio="none"><defs><linearGradient id="pvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10B981" stop-opacity=".28"/><stop offset="1" stop-color="#10B981" stop-opacity="0"/></linearGradient></defs><path d="M0 90 C40 80 60 60 100 66 S160 30 200 40 S260 70 300 34 S360 14 400 20 L400 110 L0 110Z" fill="url(#pvg)"/><path class="pv-line" d="M0 90 C40 80 60 60 100 66 S160 30 200 40 S260 70 300 34 S360 14 400 20" fill="none" stroke="#10B981" stroke-width="2.5"/><path class="pv-line l2" d="M0 98 C50 92 80 84 120 86 S190 64 230 70 S300 58 340 50 S380 44 400 46" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="4 4" opacity=".6"/></svg></div>
        </div></div></div></div>
    </section>

    <section class="section alt"><div class="container"><div class="sec-head reveal"><span class="eyebrow">Why choose us</span><h2>Built for learners who want real skills</h2><p>Short lessons, real projects and honest affiliate rules — no hype.</p></div>
      <div class="features">${[['play-circle', 'Practical video lessons', 'Step-by-step videos you can apply the same day.'], ['layers', 'Structured learning paths', 'From beginner to advanced in a clear sequence.'], ['users', 'Active community', 'Ask questions and learn alongside peers.'], ['file-text', 'Templates & resources', 'Downloadable checklists, ad templates and swipe files.'], ['award', 'Certificates', 'Earn a certificate for every completed course.'], ['shield-check', 'Transparent affiliate', 'Every commission is visible, auditable and rule-based.']]
        .map(([i, t, d], k) => `<div class="feature reveal" style="transition-delay:${k * 60}ms"><div class="ico">${ic(i)}</div><h4>${t}</h4><p>${d}</p></div>`).join('')}</div></div></section>

    <section class="section"><div class="container"><div class="sec-head reveal"><span class="eyebrow">Skills</span><h2>Digital marketing skills you can learn</h2></div>
      <div class="skills reveal">${skills.map(([i, t]) => `<span class="skill">${ic(i)}${t}</span>`).join('')}</div></div></section>

    <section class="section alt"><div class="container"><div class="sec-head reveal"><span class="eyebrow">Membership</span><h2>Choose your package</h2><p>One-time payment, lifetime access. Upgrade anytime.</p></div>
      <div class="pricing">${priceCards(activePkgs())}</div><div class="scroll-hint">Swipe to see all plans ${ic('arrow-right')}</div></div></section>

    ${payoutStrip()}
    <section class="section"><div class="container"><div class="sec-head reveal"><span class="eyebrow">How it works</span><h2>Start learning in four simple steps</h2></div>
      <div class="steps">${[['Create account', 'Register free with your email and mobile.'], ['Pick a package', 'Choose the skills that match your goals.'], ['Learn & practice', 'Watch lessons, download resources, track progress.'], ['Share & earn', 'Optionally recommend us and earn on genuine sales.']]
        .map(([t, d], i) => `<div class="step reveal" style="transition-delay:${i * 80}ms"><div class="n">${i + 1}</div><h4>${t}</h4><p>${d}</p></div>`).join('')}</div></div></section>

    <section class="section alt"><div class="container two">
      <div class="reveal"><span class="eyebrow">Affiliate program</span><h2 style="font-size:30px;letter-spacing:-.03em;margin:10px 0">Recommend what you learn. Earn on real sales.</h2>
        <p class="muted" style="margin-bottom:18px">Every member gets a unique referral link. When someone buys a package through it and the payment is verified, you earn a package-specific commission — single level, fully transparent.</p>
        <div class="info-list">${[['link', 'Unique referral link for every member'], ['percent', 'Commission set per package (15%–25%)'], ['wallet', 'Wallet with full transaction ledger'], ['landmark', 'Withdraw to bank or UPI after review']].map(([i, t]) => `<div class="info-row"><span class="ico">${ic(i)}</span><div style="padding-top:8px">${t}</div></div>`).join('')}</div>
        <a href="#/affiliate" class="btn btn-primary" style="margin-top:20px">Learn more ${ic('arrow-right')}</a></div>
      <div class="reveal card" style="padding:22px"><div class="card-h"><h3>Affiliate Dashboard</h3><span class="badge b-green">Live preview</span></div>
        <div class="stats" style="grid-template-columns:1fr 1fr;margin-bottom:12px">${stat('Total referrals', '47', 'users')}${stat('Converted', '32', 'check-circle')}${stat('Paid out', '₹31,000', 'banknote')}${stat('Balance', '₹11,800', 'wallet', '', true)}</div>
        <div class="ref-box"><code>growthpilot.in/register?ref=RAVI2481</code><button class="btn btn-primary btn-sm">${ic('copy')}Copy</button></div><p class="muted small" style="margin-top:10px">Illustrative example only. Earnings are not guaranteed.</p></div>
    </div></section>

    <section class="section"><div class="container"><div class="sec-head reveal"><span class="eyebrow">Testimonials</span><h2>Loved by learners</h2></div>
      <div class="testis">${DB.d.testimonials.map((t, i) => `<div class="testi reveal" style="transition-delay:${i * 80}ms"><div class="stars">${ic('star').repeat(5)}</div><p>“${esc(t.text)}”</p><div class="who"><img src="${t.img}" alt=""><div><b>${esc(t.name)}</b><div class="muted small">${esc(t.role)}</div></div></div></div>`).join('')}</div></div></section>

    <section class="section alt"><div class="container"><div class="sec-head reveal"><span class="eyebrow">FAQ</span><h2>Frequently asked questions</h2></div>
      <div class="faq">${DB.d.faqs.map(f => `<div class="faq-item reveal"><button class="faq-q">${esc(f.q)}${ic('plus')}</button><div class="faq-a">${esc(f.a)}</div></div>`).join('')}</div></div></section>

    <section class="section"><div class="container"><div class="cta-band reveal"><div><h3>Ready to build real marketing skills?</h3><p>Join thousands of learners growing their careers and businesses.</p></div><a href="#/register" class="btn btn-primary btn-lg">Get Started ${ic('arrow-right')}</a></div></div></section>`;
  },
  about() {
    return pageHead('About Us', 'Who we are and why we built ' + C().brand) + `
    <section class="section"><div class="container two"><div class="reveal"><span class="eyebrow">Our story</span><h2 style="font-size:28px;margin:10px 0">Practical education for the digital economy</h2><p class="muted">${esc(C().about)}</p>
      <div class="stats" style="grid-template-columns:repeat(3,1fr);margin-top:22px">${stat('Learners', '12K+', 'users')}${stat('Courses', DB.d.courses.length + '', 'book-open')}${stat('Cities', '180+', 'map-pin')}</div></div>
      <div class="hero-img reveal"><img src="img/p2.png" alt=""></div></div></section>
    <section class="section alt"><div class="container"><div class="features">
      <div class="feature reveal"><div class="ico">${ic('target')}</div><h4>Mission</h4><p>${esc(C().mission)}</p></div>
      <div class="feature reveal"><div class="ico">${ic('eye')}</div><h4>Vision</h4><p>${esc(C().vision)}</p></div>
      <div class="feature reveal"><div class="ico">${ic('flag')}</div><h4>Objectives</h4><p>Affordable courses, measurable skill outcomes, and an honest, regulation-friendly affiliate program.</p></div></div></div></section>
    <section class="section"><div class="container"><div class="sec-head reveal"><span class="eyebrow">Team</span><h2>The people behind the platform</h2></div>
      <div class="team">${[['Sameer Khan', 'Head of Paid Ads', 'img/p1.png'], ['Nikhil Rao', 'SEO & Content Lead', 'img/p2.png'], ['David Thomas', 'Community & Support', 'img/p3.png']].map(([n, r, i]) => `<div class="member reveal"><img src="${i}"><b>${n}</b><div class="muted small">${r}</div></div>`).join('')}</div>
      <div class="card reveal" style="margin-top:30px;display:flex;gap:30px;flex-wrap:wrap"><div class="info-row"><span class="ico">${ic('mail')}</span><div><b>Email</b><div class="muted">${esc(C().email)}</div></div></div><div class="info-row"><span class="ico">${ic('phone')}</span><div><b>Phone</b><div class="muted">${esc(C().phone)}</div></div></div><div class="info-row"><span class="ico">${ic('map-pin')}</span><div><b>Office</b><div class="muted">${esc(C().address)}</div></div></div></div></div></section>`;
  },
  packages() {
    return pageHead('Membership Packages', 'One-time payment with lifetime access. All prices include taxes.', 'Packages') + `
    <section class="section"><div class="container"><div class="pricing">${priceCards(activePkgs())}</div><div class="scroll-hint">Swipe to see all plans ${ic('arrow-right')}</div>
    <div class="card reveal" style="margin-top:30px"><div class="card-h"><h3>Compare packages</h3></div>${table(['Package', 'Price', 'Courses', 'Access', 'Affiliate commission'], activePkgs().map(p => [`<b>${esc(p.name)}</b> ${p.featured ? '<span class="badge b-green">Popular</span>' : ''}`, inr(p.price), p.courses.length, p.duration, p.commission + '%']))}</div>
    <div class="notice info reveal" style="margin-top:16px">${ic('info')}<span>Payments are processed securely by Razorpay. Access is activated only after the payment is verified on our server.</span></div></div></section>`;
  },
  courses(q) {
    const cats = ['All', ...new Set(DB.d.courses.map(c => c.cat))], cur = q.cat || 'All';
    const list = DB.d.courses.filter(c => c.published && (cur === 'All' || c.cat === cur));
    return pageHead('Courses', 'Explore practical courses across ads, content, SEO and strategy.') + `
    <section class="section"><div class="container"><div class="chips">${cats.map(c => `<a href="#/courses?cat=${encodeURIComponent(c)}" class="chip ${c === cur ? 'on' : ''}">${c}</a>`).join('')}</div>
    <div class="course-grid">${list.map(c => courseCard(c, !Session.user(), Session.user() ? '#/app/courses/' + c.id : '#/login')).join('')}</div></div></section>`;
  },
  affiliate() {
    return pageHead('Affiliate Program', 'A simple, single-level referral program based only on genuine package sales.') + `
    <section class="section"><div class="container"><div class="steps">${[['Get your link', 'Every registered member receives a unique referral code and URL.'], ['Share honestly', 'Recommend courses to people who will benefit from them.'], ['Sale is verified', 'Commission is created only after the buyer’s payment is verified.'], ['Withdraw', 'Approved commissions move to your wallet for withdrawal.']].map(([t, d], i) => `<div class="step reveal"><div class="n">${i + 1}</div><h4>${t}</h4><p>${d}</p></div>`).join('')}</div></div></section>
    <section class="section alt"><div class="container two"><div class="reveal"><h2 style="font-size:26px;margin-bottom:10px">How commissions are calculated</h2><p class="muted" style="margin-bottom:16px">Commission = package price × package commission rate. One level only — you earn on your direct referrals’ purchases, never on recruitment alone.</p>
      ${table(['Package', 'Price', 'Rate', 'You earn'], activePkgs().map(p => [esc(p.name), inr(p.price), p.commission + '%', `<b>${inr(Math.round(p.price * p.commission / 100))}</b>`]))}</div>
      <div class="reveal"><h2 style="font-size:26px;margin-bottom:10px">Tracking & withdrawals</h2><div class="info-list">${[['mouse-pointer-click', 'Referral tracking', 'Your code is stored when a visitor opens your link and is attached at registration.'], ['clock', 'Hold period', 'Commissions stay pending for ' + DB.d.settings.holdDays + ' days to cover refunds.'], ['wallet', 'Minimum withdrawal', 'You can withdraw once your available balance is ' + inr(DB.d.settings.minWithdraw) + ' or more.'], ['rotate-ccw', 'Refunds', 'If a purchase is refunded, its commission is reversed.']].map(([i, t, d]) => `<div class="info-row"><span class="ico">${ic(i)}</span><div><b>${t}</b><div class="muted">${d}</div></div></div>`).join('')}</div></div></div></section>
    <section class="section"><div class="container"><div class="card reveal"><h3 style="margin-bottom:10px">Terms & eligibility</h3><ul class="prose" style="padding-left:20px"><li>Only registered members with a verified account are eligible.</li><li>Self-referrals and duplicate accounts are not allowed and will be reversed.</li><li>No misleading income claims may be made while promoting.</li><li>Earnings are <b>not guaranteed</b> and depend entirely on genuine sales.</li><li>Payouts require valid bank or UPI details and may need KYC.</li></ul>
      <a href="#/register" class="btn btn-primary" style="margin-top:16px">Join and get your link</a></div></div></section>`;
  },
  contact() {
    return pageHead('Contact Us', 'We usually reply within one working day.') + `
    <section class="section"><div class="container two" style="align-items:start"><form class="card reveal" id="contactForm"><h3 style="margin-bottom:14px">Send us a message</h3>
      <div class="grid2"><div class="field"><label>Full name</label><input class="input" name="name" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" required></div></div>
      <div class="field"><label>Subject</label><select class="input" name="cat"><option>General</option><option>Packages</option><option>Affiliate</option><option>Payments</option></select></div>
      <div class="field"><label>Message</label><textarea class="input" name="msg" required></textarea></div><button class="btn btn-primary">${ic('send')}Send message</button></form>
      <div class="reveal"><div class="info-list">${[['mail', 'Email', C().email], ['phone', 'Phone', C().phone], ['map-pin', 'Address', C().address], ['clock', 'Support hours', 'Mon–Sat, 10:00 AM – 7:00 PM IST']].map(([i, t, d]) => `<div class="info-row"><span class="ico">${ic(i)}</span><div><b>${t}</b><div class="muted">${esc(d)}</div></div></div>`).join('')}</div>
      <h3 style="margin:26px 0 12px">Quick answers</h3><div class="faq">${DB.d.faqs.slice(0, 3).map(f => `<div class="faq-item"><button class="faq-q">${esc(f.q)}${ic('plus')}</button><div class="faq-a">${esc(f.a)}</div></div>`).join('')}</div></div></div></section>`;
  },
  help() {
    return pageHead('Help Center', 'Guides, tutorials and answers to common questions.') + `<section class="section"><div class="container">
      <div class="features">${[['user-plus', 'Getting started', 'Create an account, verify email and choose a package.'], ['credit-card', 'Payments & invoices', 'How Razorpay payments, receipts and refunds work.'], ['book-open', 'Using courses', 'Track progress, download resources, get certificates.'], ['share-2', 'Affiliate guide', 'Share your link and understand commission status.'], ['wallet', 'Wallet & withdrawals', 'Minimums, hold periods and payout timelines.'], ['shield', 'Account security', 'Passwords, sessions and keeping your account safe.']].map(([i, t, d]) => `<div class="feature reveal"><div class="ico">${ic(i)}</div><h4>${t}</h4><p>${d}</p></div>`).join('')}</div>
      <div class="sec-head reveal" style="margin-top:50px"><h2>FAQs</h2></div><div class="faq">${DB.d.faqs.map(f => `<div class="faq-item reveal"><button class="faq-q">${esc(f.q)}${ic('plus')}</button><div class="faq-a">${esc(f.a)}</div></div>`).join('')}</div>
      <div class="center" style="margin-top:30px"><a href="${Session.user() ? '#/app/support' : '#/contact'}" class="btn btn-primary">${ic('life-buoy')}Contact support</a></div></div></section>`;
  },
  privacy() {
    return pageHead('Privacy Policy', 'Last updated ' + fdate(new Date())) + `<section class="section"><div class="container prose">
      <div class="notice" style="margin-bottom:20px">${ic('alert-triangle')}<span>Template text. Have it reviewed for applicable Indian law (DPDP Act 2023, IT Act) before launch.</span></div>
      <h3>1. Information we collect</h3><p>Name, email, mobile, address, payment references and payout details you provide, plus usage data such as course progress.</p>
      <h3>2. How we use it</h3><p>To provide courses, process payments, calculate commissions, prevent fraud and send service notifications.</p>
      <h3>3. Payments</h3><p>Card and UPI details are handled by Razorpay. We do not store full card numbers.</p>
      <h3>4. Sharing</h3><p>We share data only with service providers (payments, email, storage) and when legally required.</p>
      <h3>5. Your rights</h3><p>You can access, correct or request deletion of your personal data by contacting ${esc(C().email)}.</p>
      <h3>6. Security & retention</h3><p>Passwords are hashed, sessions are secured, and financial records are retained as required by law.</p></div></section>`;
  },
  terms() {
    return pageHead('Terms & Conditions', 'Please read carefully before purchasing.') + `<section class="section"><div class="container prose">
      <div class="notice" style="margin-bottom:20px">${ic('alert-triangle')}<span>Template text. Must be reviewed by a legal professional for Indian requirements before launch.</span></div>
      ${[['Membership conditions', 'Packages grant access to listed courses for the stated duration. Accounts are personal and non-transferable.'], ['Affiliate terms', 'Single-level program. Commissions are paid only on verified sales of packages to genuine buyers.'], ['Commission rules', 'Rates are set per package by the administrator and shown publicly. Commissions stay pending during the hold period.'], ['Refund policy', 'Refund requests within 7 days of purchase are reviewed case by case. Refunded purchases reverse related commissions.'], ['Withdrawal conditions', 'Minimum withdrawal is ' + inr(DB.d.settings.minWithdraw) + '. Payouts are verified by our finance team and may require KYC.'], ['Account termination', 'We may suspend accounts for fraud, self-referral, abuse or misleading promotion.'], ['User responsibilities', 'Keep your credentials safe, provide accurate information, and never promise guaranteed earnings to others.']]
        .map(([t, d], i) => `<h3>${i + 1}. ${t}</h3><p>${d}</p>`).join('')}</div></section>`;
  },
};

/* ----- Purchase flow (simulated Razorpay checkout) ----- */
function buyPackage(pid) {
  const u = Session.user(), p = Biz.pkg(pid);
  if (!u) { sessionStorage.setItem('gp_after_login', pid); toast('Please login or register to continue', 'bad'); return go('#/login'); }
  if (u.pkg === pid) return toast('You already own this package', 'bad');
  let method = 'UPI';
  const m = modal({ raw: true, body: `<div class="rzp-head"><div><div style="font-weight:600">${esc(C().brand)}</div><div style="font-size:12px;opacity:.7">${esc(p.name)} · Order created on server</div></div><div style="text-align:right"><div style="font-size:20px;font-weight:700">${inr(p.price)}</div><div style="font-size:11px;opacity:.7">Razorpay (demo)</div></div></div>
    <div class="modal-b" id="rzb"><p class="muted small" style="margin-bottom:12px">Choose a payment method</p>
    ${[['UPI', 'smartphone', 'Google Pay, PhonePe, Paytm'], ['Card', 'credit-card', 'Visa, Mastercard, RuPay'], ['Netbanking', 'landmark', 'All major Indian banks']].map(([n, i, d], k) => `<div class="pay-opt ${k ? '' : 'on'}" data-m="${n}"><span class="ico" style="color:var(--primary-d)">${ic(i)}</span><div><b>${n}</b><div class="muted small">${d}</div></div></div>`).join('')}
    <div class="notice info" style="margin-top:12px">${ic('info')}<span>Demo checkout — no real money is charged.</span></div></div>
    <div class="modal-f"><button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary" id="payNow">Pay ${inr(p.price)}</button></div>` });
  $$('.pay-opt', m).forEach(o => o.onclick = () => { $$('.pay-opt', m).forEach(x => x.classList.remove('on')); o.classList.add('on'); method = o.dataset.m; });
  $('#payNow', m).onclick = () => {
    $('#rzb', m).innerHTML = `<div style="padding:30px 0;text-align:center"><div class="spinner"></div><p style="margin-top:14px">Verifying payment signature…</p></div>`; $('.modal-f', m).remove();
    setTimeout(() => {
      const r = Biz.completePurchase(u, p, method);
      if (r.error) { closeModal(); return toast(r.error, 'bad'); }
      $('#rzb', m).innerHTML = `<div style="padding:20px 0;text-align:center"><div class="check-anim">${ic('check')}</div><h3 style="margin-top:14px">Payment successful</h3><p class="muted">${esc(p.name)} is now active.<br>Payment ID: ${r.pay.rzp}</p><button class="btn btn-primary" style="margin-top:16px" id="goPk">Go to My Package</button></div>`;
      icons(); blast();  $('#goPk', m).onclick = () => { closeModal(); go('#/app/package'); };
    }, 1500);
  };
}

/* ----- Auth pages ----- */
function authShell(inner, admin = false) {
  return `<div class="auth"><div class="auth-side ${admin ? 'admin' : ''}"><div class="blob"></div>${admin ? `<a href="#/" class="logo" style="color:#fff"><span class="logo-mark">${ic('shield-check')}</span>${esc(C().brand)} Admin</a>` : LOGO()}
    <div class="page-anim"><h2>${admin ? 'Administrator console' : 'Learn. Grow. Earn honestly.'}</h2><p class="muted">${admin ? 'Restricted area. All actions are recorded in the audit log.' : 'Join thousands of learners building job-ready digital marketing skills.'}</p>
    ${admin ? '' : `<div class="faces" style="margin-top:22px"><img src="img/p1.png" style="width:44px;height:44px"><img src="img/p2.png" style="width:44px;height:44px"><img src="img/p3.png" style="width:44px;height:44px"></div>`}</div>
    <p class="muted small">© ${new Date().getFullYear()} ${esc(C().brand)}</p></div>
    <div class="auth-main" style="position:relative"><div style="position:absolute;top:16px;right:16px">${Theme.btn()}</div><div class="auth-box page-anim">${inner}</div></div></div>`;
}
const pw = (name, label, ph = '••••••••') => `<div class="field"><label>${label}</label><div class="pw-wrap"><input class="input" type="password" name="${name}" placeholder="${ph}"><button type="button" class="eye" data-eye>${ic('eye')}</button></div></div>`;
function bindEyes() { $$('[data-eye]').forEach(b => b.onclick = () => { const i = b.previousElementSibling; i.type = i.type === 'password' ? 'text' : 'password'; }); }

const Auth = {
  login() {
    return authShell(`<a href="#/" class="muted small" style="display:inline-flex;gap:6px;margin-bottom:22px">${ic('arrow-left')}Back to website</a><h1>Welcome back</h1><p class="sub">Login to your member dashboard</p>
    <form id="loginForm" novalidate><div class="field"><label>Email or mobile number</label><input class="input" name="id" placeholder="you@example.com"></div>${pw('pass', 'Password')}
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px"><label class="check"><input type="checkbox" checked>Remember me</label><a href="#/forgot" class="small" style="color:var(--primary-d);font-weight:500">Forgot password?</a></div>
    <button class="btn btn-primary btn-block btn-lg">Login</button></form>
    <p class="center muted" style="margin-top:18px">New here? <a href="#/register" style="color:var(--primary-d);font-weight:600">Create an account</a></p>
    <div class="demo-box">Demo member: <code>demo@growthpilot.in</code> / <code>demo123</code> <button class="btn btn-sm btn-outline" id="fillDemo" style="margin-top:8px">Fill demo login</button></div>`);
  },
  register(q) {
    const ref = q.ref || sessionStorage.getItem('gp_ref') || '';
    const refU = ref && DB.d.users.find(u => u.ref === ref.toUpperCase());
    return authShell(`<h1>Create your account</h1><p class="sub">Start learning in less than a minute</p>
    ${refU ? `<div class="notice ok" style="margin-bottom:14px">${ic('user-check')}<span>Referred by <b>${esc(refU.name)}</b></span></div>` : ''}
    <form id="regForm" novalidate><div class="field"><label>Full name</label><input class="input" name="name" placeholder="Your name"></div>
    <div class="grid2"><div class="field"><label>Email</label><input class="input" name="email" type="email" placeholder="you@example.com"></div><div class="field"><label>Mobile number</label><input class="input" name="mobile" placeholder="10-digit mobile" maxlength="10"></div></div>
    <div class="grid2">${pw('pass', 'Password', 'Min 6 characters')}${pw('pass2', 'Confirm password')}</div>
    <div class="field"><label>Referral code <span class="muted">(optional)</span></label><input class="input" name="ref" value="${esc(ref)}" placeholder="e.g. RAVI2481" style="text-transform:uppercase"></div>
    <label class="check" style="margin-bottom:16px"><input type="checkbox" name="terms">I agree to the <a href="#/terms" style="color:var(--primary-d)">Terms</a> and <a href="#/privacy" style="color:var(--primary-d)">Privacy Policy</a></label>
    <button class="btn btn-primary btn-block btn-lg">Create account</button></form>
    <p class="center muted" style="margin-top:18px">Already have an account? <a href="#/login" style="color:var(--primary-d);font-weight:600">Login</a></p>`);
  },
  forgot() {
    return authShell(`<a href="#/login" class="muted small" style="display:inline-flex;gap:6px;margin-bottom:22px">${ic('arrow-left')}Back to login</a><h1>Reset password</h1><p class="sub">We’ll send a 6-digit OTP to verify it’s you</p>
    <form id="fpForm" novalidate><div id="fp1"><div class="field"><label>Email or mobile number</label><input class="input" name="id" placeholder="you@example.com"></div><button class="btn btn-primary btn-block btn-lg" type="button" id="sendOtp">Send OTP</button></div>
    <div id="fp2" class="hide"><div class="notice ok" style="margin-bottom:14px">${ic('mail-check')}<span>OTP sent. Demo OTP: <b>123456</b></span></div><label class="small" style="font-weight:500">Enter OTP</label><div class="otp" style="margin-top:6px">${'<input maxlength="1" inputmode="numeric">'.repeat(6)}</div>
    ${pw('pass', 'New password')}${pw('pass2', 'Confirm new password')}<button class="btn btn-primary btn-block btn-lg">Update password</button></div></form>`);
  },
  verify() {
    const s = Session.get(); const u = s.pendingVerify && Biz.user(s.pendingVerify);
    return authShell(`<div style="width:52px;height:52px;border-radius:12px;background:var(--primary-xl);color:var(--primary-d);display:grid;place-items:center;margin-bottom:16px">${ic('mail-check')}</div><h1>Verify your account</h1>
    <p class="sub">Enter the 6-digit code sent to <b>${esc(u ? u.email : 'your email')}</b></p><div class="notice info" style="margin-bottom:14px">${ic('info')}<span>Demo OTP: <b>123456</b> · Code expires in 10 minutes</span></div>
    <form id="vForm"><div class="otp">${'<input maxlength="1" inputmode="numeric">'.repeat(6)}</div><button class="btn btn-primary btn-block btn-lg">Verify & continue</button></form>
    <p class="center muted" style="margin-top:16px">Didn’t get it? <button class="btn btn-ghost btn-sm" id="resend">Resend code <span id="cd"></span></button></p>`);
  },
  adminLogin() {
    return authShell(`<a href="#/" class="muted small" style="display:inline-flex;gap:6px;margin-bottom:22px">${ic('arrow-left')}Back to website</a><h1>Admin login</h1><p class="sub">Authorised staff only</p>
    <form id="aForm" novalidate><div class="field"><label>Admin email</label><input class="input" name="email" placeholder="admin@growthpilot.in"></div>${pw('pass', 'Password')}
    <button class="btn btn-primary btn-block btn-lg" style="background:#111827">${ic('shield-check')}Login to admin</button></form>
    <div class="demo-box">Demo admins (password <code>admin123</code>):<br><code>admin@growthpilot.in</code> Super Admin<br><code>finance@growthpilot.in</code> Finance Manager<br><code>support@growthpilot.in</code> Support Manager
    <br><button class="btn btn-sm btn-outline" id="fillAdmin" style="margin-top:8px">Fill Super Admin</button></div>`, true);
  },
};

function otpBind() { const ins = $$('.otp input'); ins.forEach((i, k) => { i.oninput = () => { i.value = i.value.replace(/\D/, ''); if (i.value && ins[k + 1]) ins[k + 1].focus(); }; i.onkeydown = e => { if (e.key === 'Backspace' && !i.value && ins[k - 1]) ins[k - 1].focus(); }; }); if (ins[0]) ins[0].onpaste = e => { const t = (e.clipboardData.getData('text') || '').replace(/\D/g, ''); ins.forEach((x, k) => x.value = t[k] || ''); e.preventDefault(); }; return () => ins.map(i => i.value).join(''); }

function bindAuth(route) {
  bindEyes();
  if (route === 'login') {
    $('#fillDemo').onclick = () => { $('[name=id]').value = 'demo@growthpilot.in'; $('[name=pass]').value = 'demo123'; };
    $('#loginForm').onsubmit = e => { e.preventDefault(); const f = e.target, v = formData(f); clearErr(f);
      if (!v.id) return fieldErr(f, 'id', 'Enter your email or mobile'); if (!v.pass) return fieldErr(f, 'pass', 'Enter your password');
      const u = DB.d.users.find(x => (x.email === v.id.trim().toLowerCase() || x.mobile === v.id.trim()));
      if (!u || u.pass !== v.pass) return fieldErr(f, 'pass', 'Incorrect email/mobile or password');
      if (u.status === 'suspended') return fieldErr(f, 'id', 'This account is suspended. Contact support.');
      if (!u.verified) { Session.set({ pendingVerify: u.id }); return go('#/verify'); }
      Session.set({ type: 'user', id: u.id }); sessionStorage.setItem('gp_open_sb', 1); toast('Welcome back, ' + u.name.split(' ')[0] + '!');
      const after = sessionStorage.getItem('gp_after_login'); sessionStorage.removeItem('gp_after_login');
      go('#/app'); if (after) setTimeout(() => buyPackage(after), 500); };
  }
  if (route === 'register') {
    $('#regForm').onsubmit = e => { e.preventDefault(); const f = e.target, v = formData(f); clearErr(f); let ok = true;
      if (v.name.trim().length < 3) { fieldErr(f, 'name', 'Enter your full name'); ok = false; }
      if (!/^\S+@\S+\.\S+$/.test(v.email)) { fieldErr(f, 'email', 'Enter a valid email'); ok = false; }
      else if (DB.d.users.some(u => u.email === v.email.toLowerCase())) { fieldErr(f, 'email', 'Email already registered'); ok = false; }
      if (!/^[6-9]\d{9}$/.test(v.mobile)) { fieldErr(f, 'mobile', 'Enter a valid 10-digit mobile'); ok = false; }
      else if (DB.d.users.some(u => u.mobile === v.mobile)) { fieldErr(f, 'mobile', 'Mobile already registered'); ok = false; }
      if ((v.pass || '').length < 6) { fieldErr(f, 'pass', 'Minimum 6 characters'); ok = false; }
      if (v.pass !== v.pass2) { fieldErr(f, 'pass2', 'Passwords do not match'); ok = false; }
      let refU = null; if (v.ref) { refU = DB.d.users.find(u => u.ref === v.ref.trim().toUpperCase()); if (!refU) { fieldErr(f, 'ref', 'Invalid referral code'); ok = false; } }
      if (!v.terms) { toast('Please accept the terms', 'bad'); ok = false; }
      if (!ok) return;
      const n = DB.d.users.length + 1, id = 'u' + Date.now();
      const u = { id, uid: 'GP' + (10000 + n), name: v.name.trim(), email: v.email.toLowerCase(), mobile: v.mobile, pass: v.pass, role: 'user', status: 'active', verified: false, ref: v.name.trim().split(' ')[0].toUpperCase().slice(0, 5) + Math.floor(1000 + Math.random() * 9000), referredBy: refU ? refU.id : null, created: new Date().toISOString(), pkg: null, pkgDate: null, profile: { address: '', state: '', city: '', dob: '', avatar: '' }, payout: {}, prefs: { email: true, sms: false, referral: true, commission: true } };
      DB.d.users.push(u); if (refU) Biz.notify(refU.id, 'New referral', u.name + ' registered with your link.', 'user-plus');
      Biz.notify(u.id, 'Welcome to ' + C().brand + '!', 'Explore packages to unlock your courses.', 'party-popper');
      DB.save(); sessionStorage.removeItem('gp_ref'); Session.set({ pendingVerify: u.id }); toast('Account created. Verify your email.'); go('#/verify'); };
  }
  if (route === 'forgot') {
    const get = otpBind();
    $('#sendOtp').onclick = () => { const f = $('#fpForm'), v = $('[name=id]').value.trim(); clearErr(f);
      const u = DB.d.users.find(x => x.email === v.toLowerCase() || x.mobile === v); if (!u) return fieldErr(f, 'id', 'No account found with this email/mobile');
      f.dataset.uid = u.id; $('#fp1').classList.add('hide'); $('#fp2').classList.remove('hide'); $('.otp input').focus(); };
    $('#fpForm').onsubmit = e => { e.preventDefault(); const f = e.target, v = formData(f); clearErr(f);
      if (get() !== '123456') return toast('Invalid or expired OTP', 'bad'); if ((v.pass || '').length < 6) return fieldErr(f, 'pass', 'Minimum 6 characters'); if (v.pass !== v.pass2) return fieldErr(f, 'pass2', 'Passwords do not match');
      Biz.user(f.dataset.uid).pass = v.pass; DB.save(); toast('Password updated. Please login.'); go('#/login'); };
  }
  if (route === 'verify') {
    const get = otpBind(); let t = 0, timer;
    $('#vForm').onsubmit = e => { e.preventDefault(); if (get() !== '123456') return toast('Invalid or expired code', 'bad');
      const s = Session.get(), u = s.pendingVerify && Biz.user(s.pendingVerify); if (!u) return go('#/login'); u.verified = true; DB.save(); Session.set({ type: 'user', id: u.id }); sessionStorage.setItem('gp_open_sb', 1); toast('Account verified!'); go('#/app'); };
    $('#resend').onclick = () => { if (t > 0) return; t = 30; toast('New code sent'); timer = setInterval(() => { t--; $('#cd') && ($('#cd').textContent = t > 0 ? '(' + t + 's)' : ''); if (t <= 0) clearInterval(timer); }, 1000); };
  }
  if (route === 'admin-login') {
    $('#fillAdmin').onclick = () => { $('[name=email]').value = 'admin@growthpilot.in'; $('[name=pass]').value = 'admin123'; };
    $('#aForm').onsubmit = e => { e.preventDefault(); const f = e.target, v = formData(f); clearErr(f);
      const a = DB.d.admins.find(x => x.email === v.email.trim().toLowerCase() && x.pass === v.pass);
      if (!a) return fieldErr(f, 'pass', 'Invalid admin credentials');
      if (a.status === 'disabled') return fieldErr(f, 'email', 'This admin account is disabled. Contact the Super Admin.');
      a.lastLogin = new Date().toISOString();
      Session.set({ type: 'admin', id: a.id }); sessionStorage.setItem('gp_open_sb', 1); Biz.audit('Logged in'); DB.save(); toast('Welcome, ' + a.name); go('#/admin'); };
  }
}
function bindContact() { const f = $('#contactForm'); if (f) f.onsubmit = e => { e.preventDefault(); const v = formData(f);
  DB.d.tickets.unshift({ id: 'TK' + (1000 + DB.d.tickets.length + 30), uid: null, guest: v.name + ' <' + v.email + '>', subject: v.cat + ' enquiry', cat: v.cat, status: 'open', date: new Date().toISOString(), messages: [{ by: 'user', text: v.msg, date: new Date().toISOString() }] });
  DB.save(); f.reset(); toast('Message sent! We will reply soon.'); }; }
