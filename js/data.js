/* ===== Demo data store (localStorage) — replace with real APIs later ===== */
const KEY = 'gp_demo_db_v1';
const today = new Date();
const daysAgo = n => new Date(Date.now() - n * 864e5).toISOString();

function seed() {
  const packages = [
    { id: 'p1', name: 'Ads Lite', price: 1999, desc: 'Start your digital marketing journey.', duration: 'Lifetime', status: 'active', featured: false, commission: 15,
      features: ['3 starter courses', 'Facebook Ads basics', 'Community access', 'Certificate'], courses: ['c1', 'c2'] },
    { id: 'p2', name: 'Ads Pro', price: 3999, desc: 'Paid ads + content skills for growth.', duration: 'Lifetime', status: 'active', featured: false, commission: 18,
      features: ['6 courses', 'Meta + Google Ads', 'Canva design', 'Weekly live Q&A'], courses: ['c1', 'c2', 'c3', 'c4'] },
    { id: 'p3', name: 'Ads Supreme', price: 7999, desc: 'Full-funnel marketing skill set.', duration: 'Lifetime', status: 'active', featured: true, commission: 20,
      features: ['10 courses', 'SEO & YouTube', 'Funnels & landing pages', 'Priority support', 'Templates pack'], courses: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'] },
    { id: 'p4', name: 'Ads Premium', price: 13499, desc: 'Agency-level skills and toolkits.', duration: 'Lifetime', status: 'active', featured: false, commission: 22,
      features: ['All courses', 'Client acquisition', 'Agency toolkit', '1:1 mentor session'], courses: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'] },
    { id: 'p5', name: 'Ads Premium+', price: 19999, desc: 'Everything, plus mentorship.', duration: 'Lifetime', status: 'active', featured: false, commission: 25,
      features: ['All courses + future', 'Monthly mentorship', 'Live projects', 'Portfolio review', 'VIP community'], courses: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9'] },
  ];
  const L = (t, n) => Array.from({ length: n }, (_, i) => ({ id: t + '-l' + (i + 1), title: ['Introduction', 'Core concepts', 'Setting up', 'Hands-on walkthrough', 'Common mistakes', 'Advanced tactics', 'Case study', 'Final project'][i] || 'Lesson ' + (i + 1), dur: (6 + i * 3) + ' min', video: 'https://example.com/video/' + t + (i + 1) }));
  const courses = [
    { id: 'c1', title: 'Facebook & Instagram Ads', cat: 'Paid Ads', level: 'Beginner', duration: '4h 20m', icon: 'megaphone', color: '#10B981', desc: 'Plan, launch and optimise Meta ad campaigns from zero.', published: true, lessons: L('c1', 6) },
    { id: 'c2', title: 'Content Creation Basics', cat: 'Content', level: 'Beginner', duration: '3h 05m', icon: 'pen-tool', color: '#2563EB', desc: 'Create content people actually stop scrolling for.', published: true, lessons: L('c2', 5) },
    { id: 'c3', title: 'Google Ads Mastery', cat: 'Paid Ads', level: 'Intermediate', duration: '5h 40m', icon: 'search', color: '#F59E0B', desc: 'Search, Display and Performance Max explained simply.', published: true, lessons: L('c3', 7) },
    { id: 'c4', title: 'Canva for Marketers', cat: 'Design', level: 'Beginner', duration: '2h 30m', icon: 'palette', color: '#8B5CF6', desc: 'Design social posts, ads and thumbnails fast.', published: true, lessons: L('c4', 5) },
    { id: 'c5', title: 'SEO Fundamentals', cat: 'SEO', level: 'Intermediate', duration: '4h 10m', icon: 'trending-up', color: '#0EA5E9', desc: 'Rank pages with keyword research and on-page SEO.', published: true, lessons: L('c5', 6) },
    { id: 'c6', title: 'YouTube Growth', cat: 'Content', level: 'Intermediate', duration: '3h 50m', icon: 'youtube', color: '#DC2626', desc: 'Grow a channel with strategy, thumbnails and SEO.', published: true, lessons: L('c6', 6) },
    { id: 'c7', title: 'Sales Funnels', cat: 'Strategy', level: 'Advanced', duration: '4h 45m', icon: 'filter', color: '#14B8A6', desc: 'Build funnels and landing pages that convert.', published: true, lessons: L('c7', 7) },
    { id: 'c8', title: 'Freelancing & Clients', cat: 'Strategy', level: 'Advanced', duration: '3h 15m', icon: 'briefcase', color: '#F97316', desc: 'Find, pitch and keep marketing clients.', published: true, lessons: L('c8', 5) },
    { id: 'c9', title: 'Email Marketing', cat: 'Strategy', level: 'Intermediate', duration: '2h 55m', icon: 'mail', color: '#6366F1', desc: 'Lists, automations and newsletters that sell.', published: true, lessons: L('c9', 5) },
  ];
  const names = ['Arjun Mehta', 'Priya Sharma', 'Rahul Verma', 'Sneha Reddy', 'Vikram Singh', 'Ananya Iyer', 'Karan Patel', 'Divya Nair', 'Rohit Gupta', 'Meera Joshi', 'Aditya Rao', 'Kavya Menon'];
  const users = [
    { id: 'u1', uid: 'GP10001', name: 'Ravi Kumar', email: 'demo@growthpilot.in', mobile: '9876543210', pass: 'demo123', role: 'user', status: 'active', verified: true, ref: 'RAVI2481', referredBy: null, created: daysAgo(120), pkg: 'p3', pkgDate: daysAgo(110),
      profile: { address: '12-4, Banjara Hills', state: 'Telangana', city: 'Hyderabad', dob: '1999-06-14', avatar: 'img/p1.png' }, payout: { holder: 'Ravi Kumar', bank: 'HDFC Bank', acct: 'XXXXXX4521', ifsc: 'HDFC0001234', upi: 'ravi@okhdfc' },
      prefs: { email: true, sms: false, referral: true, commission: true } },
  ];
  names.forEach((n, i) => {
    const pk = ['p1', 'p2', 'p3', 'p2', null, 'p4', 'p1', null, 'p5', 'p2', 'p3', null][i];
    users.push({ id: 'u' + (i + 2), uid: 'GP' + (10002 + i), name: n, email: n.split(' ')[0].toLowerCase() + '@mail.com', mobile: '98' + (10000000 + i * 734521).toString().slice(0, 8), pass: 'pass123', role: 'user', status: i === 7 ? 'suspended' : 'active', verified: i !== 11,
      ref: n.split(' ')[0].toUpperCase().slice(0, 5) + (3000 + i * 37), referredBy: i < 8 ? 'u1' : 'u3', created: daysAgo(100 - i * 7), pkg: pk, pkgDate: pk ? daysAgo(95 - i * 7) : null,
      profile: { address: '', state: ['Telangana', 'Maharashtra', 'Karnataka', 'Tamil Nadu'][i % 4], city: ['Hyderabad', 'Pune', 'Bengaluru', 'Chennai'][i % 4], dob: '', avatar: '' }, payout: {}, prefs: { email: true, sms: false, referral: true, commission: true } });
  });
  const admins = [
    { id: 'a1', name: 'Kittu (Super Admin)', email: 'admin@growthpilot.in', pass: 'admin123', role: 'Super Admin' },
    { id: 'a2', name: 'Finance Team', email: 'finance@growthpilot.in', pass: 'admin123', role: 'Finance Manager' },
    { id: 'a3', name: 'Support Team', email: 'support@growthpilot.in', pass: 'admin123', role: 'Support Manager' },
  ];
  const pkgOf = id => packages.find(p => p.id === id);
  const payments = [], commissions = [], ledger = [];
  let pc = 5001;
  users.forEach(u => {
    if (!u.pkg) return;
    const p = pkgOf(u.pkg);
    const pay = { id: 'PAY' + pc++, rzp: 'pay_' + Math.random().toString(36).slice(2, 12).toUpperCase(), order: 'order_' + Math.random().toString(36).slice(2, 12), uid: u.id, pkg: p.id, amount: p.price, method: ['UPI', 'Card', 'Netbanking'][pc % 3], status: 'success', date: u.pkgDate };
    payments.push(pay);
    if (u.referredBy) {
      const amt = Math.round(p.price * p.commission / 100);
      const st = u.id === 'u9' || u.id === 'u12' ? 'pending' : (u.id === 'u3' ? 'paid' : 'approved');
      const c = { id: 'COM' + (7000 + commissions.length), uid: u.referredBy, from: u.id, pay: pay.id, pkg: p.id, amount: amt, type: 'Direct referral', status: st, date: u.pkgDate };
      commissions.push(c);
      if (st !== 'pending') ledger.push({ id: 'TX' + (9000 + ledger.length), uid: u.referredBy, type: 'credit', amount: amt, note: 'Commission ' + c.id, date: u.pkgDate });
    }
  });
  payments.push({ id: 'PAY' + pc++, rzp: '—', order: 'order_FAIL83KD', uid: 'u9', pkg: 'p3', amount: 7999, method: 'Card', status: 'failed', date: daysAgo(12) });
  payments.push({ id: 'PAY' + pc++, rzp: '—', order: 'order_PEND27XA', uid: 'u13', pkg: 'p2', amount: 3999, method: 'UPI', status: 'pending', date: daysAgo(1) });
  const withdrawals = [
    { id: 'WD3001', uid: 'u1', amount: 2000, status: 'paid', date: daysAgo(60), payref: 'UTR8823412', reason: '' },
    { id: 'WD3002', uid: 'u1', amount: 1500, status: 'paid', date: daysAgo(30), payref: 'UTR9912033', reason: '' },
    { id: 'WD3003', uid: 'u1', amount: 1000, status: 'pending', date: daysAgo(2), payref: '', reason: '' },
    { id: 'WD3004', uid: 'u3', amount: 800, status: 'rejected', date: daysAgo(15), payref: '', reason: 'Bank details mismatch' },
  ];
  withdrawals.forEach(w => { ledger.push({ id: 'TX' + (9000 + ledger.length), uid: w.uid, type: 'debit', amount: w.amount, note: 'Withdrawal ' + w.id, date: w.date });
    if (w.status === 'rejected') ledger.push({ id: 'TX' + (9000 + ledger.length), uid: w.uid, type: 'credit', amount: w.amount, note: 'Reversal ' + w.id, date: w.date }); });
  const notifications = [
    { id: 'n1', uid: 'u1', icon: 'indian-rupee', title: 'Commission approved', body: '₹1,600 commission from Karan Patel approved.', date: daysAgo(0.2), read: false },
    { id: 'n2', uid: 'u1', icon: 'user-plus', title: 'New referral', body: 'Meera Joshi joined using your link.', date: daysAgo(1), read: false },
    { id: 'n3', uid: 'u1', icon: 'wallet', title: 'Withdrawal requested', body: 'Your ₹1,000 withdrawal is under review.', date: daysAgo(2), read: true },
    { id: 'n4', uid: null, icon: 'megaphone', title: 'New course: Email Marketing', body: 'Now available for Premium+ members.', date: daysAgo(5), read: true },
    { id: 'n5', uid: 'u1', icon: 'badge-check', title: 'Payment confirmed', body: 'Ads Supreme activated. Happy learning!', date: daysAgo(110), read: true },
  ];
  const tickets = [
    { id: 'TK1021', uid: 'u1', subject: 'Unable to download resources', cat: 'Courses', status: 'open', date: daysAgo(3), messages: [{ by: 'user', text: 'The PDF in SEO lesson 2 is not downloading.', date: daysAgo(3) }] },
    { id: 'TK1019', uid: 'u4', subject: 'Commission not showing', cat: 'Affiliate', status: 'resolved', date: daysAgo(9), messages: [{ by: 'user', text: 'My friend bought a package but I cannot see commission.', date: daysAgo(9) }, { by: 'admin', text: 'Commissions show as pending until the payment is verified. It is now approved.', date: daysAgo(8) }] },
    { id: 'TK1022', uid: 'u6', subject: 'Change registered mobile', cat: 'Account', status: 'open', date: daysAgo(1), messages: [{ by: 'user', text: 'Please update my mobile number.', date: daysAgo(1) }] },
  ];
  return {
    packages, courses, users, admins, payments, commissions, ledger, withdrawals, notifications, tickets,
    progress: { u1: { 'c1-l1': 1, 'c1-l2': 1, 'c1-l3': 1, 'c1-l4': 1, 'c2-l1': 1, 'c3-l1': 1, 'c3-l2': 1 } },
    content: {
      brand: 'GrowthPilot', heroTitle: 'Learn digital marketing skills that ', heroAccent: 'actually pay off', heroSub: 'Practical courses on Meta Ads, Google Ads, SEO, content and freelancing — plus a transparent affiliate program to earn when you recommend us.',
      banner: '🎉 New: Email Marketing course now live for Premium+ members',
      about: 'GrowthPilot is an Indian digital-skills academy helping students, freelancers and small business owners learn modern marketing through short, practical, project-based lessons.',
      mission: 'Make practical, job-ready digital marketing education affordable for every learner in India.',
      vision: 'A generation of confident creators and marketers who can grow any business online.',
      email: 'support@growthpilot.in', phone: '+91 90000 12345', address: '4th Floor, Hitech City Road, Madhapur, Hyderabad, Telangana 500081',
      footer: 'Practical digital marketing education with a transparent affiliate program.'
    },
    faqs: [
      { q: 'Do I need any prior experience?', a: 'No. Every package starts from the basics and moves step by step to advanced topics.' },
      { q: 'How long do I get access?', a: 'All current packages come with lifetime access to the courses included in your plan.' },
      { q: 'How does the affiliate program work?', a: 'Share your referral link. When someone buys a package through it and payment is verified, you earn a commission set per package.' },
      { q: 'Are earnings guaranteed?', a: 'No. Commissions depend only on genuine package sales made through your link. We never promise fixed income.' },
      { q: 'How do withdrawals work?', a: 'Approved commissions move to your wallet. You can request a withdrawal above the minimum amount; our finance team verifies and pays it to your bank or UPI.' },
      { q: 'Can I upgrade later?', a: 'Yes, you can upgrade to a higher package anytime from your dashboard.' },
    ],
    testimonials: [
      { name: 'Sameer Khan', role: 'Freelance Ads Manager', img: 'img/p1.png', text: 'The Meta Ads course was practical and to the point. I ran my first client campaign within three weeks.' },
      { name: 'Nikhil Rao', role: 'Small Business Owner', img: 'img/p2.png', text: 'I finally understand Google Ads for my own shop. The lessons are short and easy to follow after work.' },
      { name: 'David Thomas', role: 'Content Creator', img: 'img/p3.png', text: 'Clear lessons, a helpful community, and the affiliate dashboard is very transparent about every rupee.' },
    ],
    settings: { minWithdraw: 500, holdDays: 7, defaultCommission: 15, gst: 18, razorKey: 'rzp_test_XXXXXXXXXXXX', smtp: 'smtp.zoho.in', siteName: 'GrowthPilot', otp: true, emailVerify: true, maintenance: false, twofa: false },
    audit: [
      { id: 'AL1', by: 'Kittu (Super Admin)', action: 'Approved commission COM7003', date: daysAgo(1) },
      { id: 'AL2', by: 'Finance Team', action: 'Marked WD3002 as paid (UTR9912033)', date: daysAgo(30) },
      { id: 'AL3', by: 'Kittu (Super Admin)', action: 'Updated package Ads Supreme price', date: daysAgo(40) },
    ],
  };
}

const DB = {
  d: null,
  load() { try { this.d = JSON.parse(localStorage.getItem(KEY)); } catch (e) { } if (!this.d) { this.d = seed(); this.save(); } return this.d; },
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch (e) { } },
  reset() { this.d = seed(); this.save(); },
};
DB.load();

const Session = {
  get() { try { return JSON.parse(localStorage.getItem('gp_session')) || {}; } catch (e) { return {}; } },
  set(s) { localStorage.setItem('gp_session', JSON.stringify(s)); },
  clear() { localStorage.removeItem('gp_session'); },
  user() { const s = this.get(); return s.type === 'user' ? DB.d.users.find(u => u.id === s.id) : null; },
  admin() { const s = this.get(); return s.type === 'admin' ? DB.d.admins.find(a => a.id === s.id) : null; },
};

/* ===== Business logic helpers ===== */
const Biz = {
  pkg: id => DB.d.packages.find(p => p.id === id),
  user: id => DB.d.users.find(u => u.id === id),
  course: id => DB.d.courses.find(c => c.id === id),
  wallet(uid) {
    const L = DB.d.ledger.filter(t => t.uid === uid);
    const credits = L.filter(t => t.type === 'credit').reduce((a, t) => a + t.amount, 0);
    const debits = L.filter(t => t.type === 'debit').reduce((a, t) => a + t.amount, 0);
    const C = DB.d.commissions.filter(c => c.uid === uid);
    const pending = C.filter(c => c.status === 'pending').reduce((a, c) => a + c.amount, 0);
    const earned = C.filter(c => ['approved', 'paid'].includes(c.status)).reduce((a, c) => a + c.amount, 0);
    const W = DB.d.withdrawals.filter(w => w.uid === uid);
    const withdrawn = W.filter(w => w.status === 'paid').reduce((a, w) => a + w.amount, 0);
    const inProcess = W.filter(w => ['pending', 'approved', 'processing'].includes(w.status)).reduce((a, w) => a + w.amount, 0);
    return { available: credits - debits, pending, earned, withdrawn, inProcess };
  },
  referrals: uid => DB.d.users.filter(u => u.referredBy === uid),
  hasCourse(u, cid) { const p = u && u.pkg && Biz.pkg(u.pkg); return !!(p && p.courses.includes(cid)); },
  courseProgress(uid, c) { const pr = DB.d.progress[uid] || {}; const done = c.lessons.filter(l => pr[l.id]).length; return Math.round(done / c.lessons.length * 100); },
  notify(uid, title, body, icon = 'bell') { DB.d.notifications.unshift({ id: 'n' + Date.now() + Math.random(), uid, icon, title, body, date: new Date().toISOString(), read: false }); },
  audit(action) { const a = Session.admin(); DB.d.audit.unshift({ id: 'AL' + Date.now(), by: a ? a.name : 'System', action, date: new Date().toISOString() }); },
  /* Public payout feed — built ONLY from real paid/approved records, name shortened for privacy */
  activity() {
    const short = n => { const p = n.split(' '); return p[0] + (p[1] ? ' ' + p[1][0] + '.' : ''); };
    const a = [];
    DB.d.withdrawals.filter(w => w.status === 'paid').forEach(w => { const u = Biz.user(w.uid); if (u) a.push({ u, name: short(u.name), city: u.profile.city || 'India', amount: w.amount, kind: 'withdrawal', text: 'received a payout', date: w.date }); });
    DB.d.commissions.filter(c => ['approved', 'paid'].includes(c.status)).forEach(c => { const u = Biz.user(c.uid), b = Biz.user(c.from); if (u) a.push({ u, name: short(u.name), city: u.profile.city || 'India', amount: c.amount, kind: 'commission', text: 'earned a commission on ' + Biz.pkg(c.pkg).name, date: c.date }); });
    DB.d.payments.filter(p => p.status === 'success').slice(0, 12).forEach(p => { const u = Biz.user(p.uid); if (u) a.push({ u, name: short(u.name), city: u.profile.city || 'India', amount: 0, kind: 'join', text: 'joined ' + Biz.pkg(p.pkg).name, date: p.date }); });
    return a.sort((x, y) => new Date(y.date) - new Date(x.date));
  },
  /* Simulates verified payment → activation → single-level commission (all in one "transaction") */
  completePurchase(u, p, method) {
    if (DB.d.payments.some(x => x.uid === u.id && x.pkg === p.id && x.status === 'success')) return { error: 'You already own this package.' };
    const pay = { id: 'PAY' + (5000 + DB.d.payments.length + 1), rzp: 'pay_' + Math.random().toString(36).slice(2, 12).toUpperCase(), order: 'order_' + Math.random().toString(36).slice(2, 12), uid: u.id, pkg: p.id, amount: p.price, method, status: 'success', date: new Date().toISOString() };
    DB.d.payments.unshift(pay);
    u.pkg = p.id; u.pkgDate = pay.date;
    Biz.notify(u.id, 'Payment confirmed', p.name + ' is now active. Happy learning!', 'badge-check');
    if (u.referredBy && u.referredBy !== u.id && !DB.d.commissions.some(c => c.pay === pay.id)) {
      const amt = Math.round(p.price * p.commission / 100);
      DB.d.commissions.unshift({ id: 'COM' + (7000 + DB.d.commissions.length + 1), uid: u.referredBy, from: u.id, pay: pay.id, pkg: p.id, amount: amt, type: 'Direct referral', status: 'pending', date: pay.date });
      Biz.notify(u.referredBy, 'New commission (pending)', u.name + ' purchased ' + p.name + '. ₹' + amt + ' pending approval.', 'indian-rupee');
    }
    DB.save(); return { pay };
  },
};
