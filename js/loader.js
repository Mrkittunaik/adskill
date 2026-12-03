/* ===== Loading animations: top progress bar, skeleton screens, busy buttons ===== */
(function () {
  /* top progress bar */
  const bar = document.createElement('div'); bar.id = 'topbar-progress'; bar.innerHTML = '<i></i>'; document.body.appendChild(bar);
  let t1, t2;
  window.progress = {
    start() { clearTimeout(t1); clearTimeout(t2); bar.className = 'run'; void bar.offsetWidth; bar.className = 'run go'; },
    done() { bar.className = 'run go end'; t1 = setTimeout(() => bar.className = 'run go end fade', 250); t2 = setTimeout(() => bar.className = '', 700); },
  };
  window.addEventListener('hashchange', () => progress.start(), true);

  /* skeleton screen for dashboard + admin pages */
  const sk = (cls, n = 1) => Array.from({ length: n }, () => `<div class="sk ${cls}"></div>`).join('');
  const skeleton = () => `<div class="skel"><div class="sk-ph">${sk('sk-t1')}${sk('sk-t2')}</div>
    <div class="sk-stats">${sk('sk-stat', 4)}</div><div class="sk-row">${sk('sk-big')}${sk('sk-side')}</div>${sk('sk-line', 4)}</div>`;
  let lastSkel = '';
  const _render = render;
  render = function () {
    _render();
    const path = location.hash.split('?')[0], c = $('#content');
    if (c && /^#\/(app|admin)/.test(path) && path !== lastSkel && !sessionStorage.getItem('gp_noskel')) {
      lastSkel = path; c.classList.add('is-loading'); c.insertAdjacentHTML('afterbegin', skeleton());
      setTimeout(() => { const s = $('.skel', c); if (s) s.remove(); c.classList.remove('is-loading'); c.classList.add('revealed'); animateCounters(c); progress.done(); }, 420);
    } else { if (!/^#\/(app|admin)/.test(path)) lastSkel = ''; progress.done(); }
    $$('img').forEach(im => { if (!im.complete) { im.classList.add('img-wait'); im.addEventListener('load', () => im.classList.remove('img-wait'), { once: true }); } });
  };

  /* busy spinner on key forms — shows a short "working" state before the real action runs */
  const BUSY = ['loginForm', 'regForm', 'aForm', 'fpForm', 'vForm', 'kycForm', 'wdForm2', 'profForm', 'pwForm', 'contactForm'];
  document.addEventListener('submit', e => {
    const f = e.target; if (!BUSY.includes(f.id)) return;
    if (f.dataset.go) { delete f.dataset.go; return; }
    e.preventDefault(); e.stopImmediatePropagation();
    const b = e.submitter || f.querySelector('button.btn-primary, button[type=submit], button:not([type=button])'); if (!b || b.classList.contains('busy')) return;
    b.classList.add('busy'); b.disabled = true;
    setTimeout(() => { b.classList.remove('busy'); b.disabled = false; f.dataset.go = 1; f.requestSubmit ? f.requestSubmit(b) : f.dispatchEvent(new Event('submit', { cancelable: true })); }, 650);
  }, true);
  /* spinner on modal confirm buttons */
  document.addEventListener('click', e => {
    const b = e.target.closest('#wdOk, #kOk, #aS, #ucS, #pmS, #yes'); if (!b || b.dataset.go) { if (b) delete b.dataset.go; return; }
    e.preventDefault(); e.stopImmediatePropagation(); b.classList.add('busy'); b.disabled = true;
    setTimeout(() => { b.classList.remove('busy'); b.disabled = false; b.dataset.go = 1; b.click(); }, 550);
  }, true);
})();
