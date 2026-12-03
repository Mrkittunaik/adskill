/* ===== Router ===== */
function parseHash() {
  const h = location.hash.replace(/^#\/?/, ''), [path, qs] = h.split('?');
  return { parts: (path || '').split('/').filter(Boolean), q: Object.fromEntries(new URLSearchParams(qs || '')) };
}
function render() {
  const { parts, q } = parseHash(), app = $('#app'), first = parts[0] || '';
  if (q.ref) sessionStorage.setItem('gp_ref', q.ref.toUpperCase()); // referral tracking
  let html = '', after = () => { };

  if (first === 'app') {
    const u = Session.user(); if (!u) { toast('Please login first', 'bad'); return go('#/login'); }
    const page = parts[1] || 'overview', arg = parts.slice(2).join('/');
    if (!U[page]) return go('#/app');
    html = appShell({ nav: USER_NAV, base: '#/app', cur: page, title: page, user: u, inner: U[page](u, arg, q),
      bottom: [['overview', 'Home', 'layout-dashboard'], ['courses', 'Courses', 'book-open'], ['referrals', 'Refer', 'share-2'], ['wallet', 'Wallet', 'wallet']] });
    after = () => { bindShell(); bindUser(page, u); };
  } else if (first === 'admin') {
    const a = Session.admin(); if (!a) { toast('Admin login required', 'bad'); return go('#/admin-login'); }
    const page = parts[1] || 'overview', arg = parts.slice(2).join('/');
    if (!A[page]) return go('#/admin');
    const nav = ADMIN_NAV.filter(n => can(a, n[0]));
    const inner = can(a, page) ? A[page](a, arg, q) : `<div class="card empty">${ic('shield-x')}<h3 style="margin:8px 0;color:var(--text)">Access denied</h3><p>Your role (${esc(a.role)}) cannot open this module.</p></div>`;
    html = appShell({ nav, base: '#/admin', cur: page, user: a, inner, isAdmin: true,
      bottom: [['overview', 'Home', 'layout-dashboard'], ['users', 'Users', 'users'], ['payments', 'Payments', 'credit-card'], ['withdrawals', 'Payouts', 'landmark']].filter(n => can(a, n[0])) });
    after = () => { bindShell(); bindAdmin(page, a); };
  } else if (['login', 'register', 'forgot', 'verify', 'admin-login'].includes(first)) {
    if (first === 'login' && Session.user()) return go('#/app');
    if (first === 'admin-login' && Session.admin()) return go('#/admin');
    html = { login: Auth.login, register: Auth.register, forgot: Auth.forgot, verify: Auth.verify, 'admin-login': Auth.adminLogin }[first](q);
    after = () => bindAuth(first);
  } else {
    const pages = { '': 'home', about: 'about', packages: 'packages', courses: 'courses', affiliate: 'affiliate', contact: 'contact', help: 'help', privacy: 'privacy', terms: 'terms', notifications: 'help' };
    const p = pages[first] || 'home';
    html = publicShell(Public[p](q), first);
    after = () => { bindPublic(); bindContact(); startPayoutPopups(); };
  }
  if (first === 'app' || first === 'admin' || ['login', 'register', 'forgot', 'verify', 'admin-login'].includes(first)) stopPayoutPopups();
  app.innerHTML = html;
  icons(); after(); animateCounters(app);
  document.title = DB.d.content.brand + ' — ' + (first ? first.replace('-', ' ').replace(/^./, c => c.toUpperCase()) : 'Learn Digital Marketing');
  if (!sameView) window.scrollTo(0, 0);
}
let lastPath = '', sameView = false;
window.addEventListener('hashchange', () => { const p = location.hash.split('?')[0]; sameView = p === lastPath; lastPath = p; render(); });

/* Splash / welcome screen */
window.addEventListener('DOMContentLoaded', () => {
  lastPath = location.hash.split('?')[0];
  render();
  const s = $('#splash'), seen = sessionStorage.getItem('gp_splash');
  if (s) setTimeout(() => { s.classList.add('gone'); sessionStorage.setItem('gp_splash', 1); setTimeout(() => s.remove(), 600); }, seen ? 200 : 2000);
});
