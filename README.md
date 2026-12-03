# GrowthPilot — Frontend Demo

Open `index.html` in any browser (double-click). No install needed.
Data is saved in the browser's localStorage. Use Admin > Settings > Reset demo data to start fresh.

## Logins
- Member: demo@growthpilot.in / demo123
- Super Admin: admin@growthpilot.in / admin123  (open from the footer link "Admin Login")
- Finance Manager: finance@growthpilot.in / admin123
- Support Manager: support@growthpilot.in / admin123
- Demo OTP everywhere: 123456

## Structure
index.html        entry page + welcome splash
css/style.css     full design system + mobile layout
js/data.js        demo data + business logic (wallet ledger, commissions)
js/ui.js          helpers, modals, toasts, SVG charts, CSV export
js/public.js      public site + login/register/forgot/verify/admin login
js/user.js        member dashboard
js/admin.js       admin panel (role-based)
js/app.js         hash router
img/              photos
