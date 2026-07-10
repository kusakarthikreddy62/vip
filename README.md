# VIP eTechno Academy — CRM

A modern, responsive CRM front end for VIP eTechno Academy Coaching Centre, built with **React 18 + Vite + Tailwind CSS**. Royal Blue / White / Gold theme, dark mode, role-based dashboards for all 7 user roles, charts (Recharts), and every module from the brief wired up as a working UI with realistic mock data.

> **Important — read this first:** This is a complete, polished **frontend**. It is not connected to a real backend, database, payment gateway, or messaging provider — those can't be created or run inside this chat (no live server, no PostgreSQL instance, no Razorpay/Twilio/Firebase account). Every screen works end-to-end against realistic mock data in `src/data/mockData.js`, and every place you'll need to plug in a real API is clearly commented. See "Connecting a real backend" below for exactly how to wire it up.

## 1. Run it in VS Code

**Requirements:** [Node.js 18+](https://nodejs.org) installed.

```bash
# 1. Open this folder in VS Code
# 2. Open a terminal (Terminal → New Terminal) and run:
npm install
npm run dev
```

Then open the URL shown in the terminal (usually **http://localhost:5173**) — it also opens automatically.

To build for production:
```bash
npm run build     # outputs to /dist
npm run preview   # preview the production build locally
```

## 2. Logging in (demo mode)

The login screen is a fully-styled OTP flow, but no real backend exists yet, so:
- Pick **any role** from the dropdown (Super Admin, Admin, Teacher, Counselor, Accountant, Student, Parent).
- Enter any email/password, click **Continue securely**, then enter any 6-digit code and click **Verify & Sign in**.
- You'll land on the dashboard appropriate for that role, with the sidebar showing only the modules that role should see.

## 3. What's included

- **Dashboard** — stat cards, revenue/expense area chart, course distribution donut, attendance trend, daily tasks, announcements
- **Student Management** — searchable/filterable list, profile modal, QR ID card & document actions, new-registration form
- **Admission Module** — Kanban-style lead pipeline (Inquiry → Follow-up → Demo → Converted), conversion tracking table
- **Fee Management** — fee structure by course, due reminders, transaction history, "Collect Fee" flow (Razorpay-ready UI)
- **Attendance** — per-batch daily marking, QR scan / biometric sync buttons, weekly trend chart
- **Staff Management** — profile cards, salary, leave, role badges
- **Academics** — courses & batches, timetable, homework, exams & marks, study materials
- **Communication** — bulk messaging composer across SMS / WhatsApp / Email / Push, delivery log
- **Reports** — revenue chart + 6 exportable report categories (PDF/Excel buttons wired to be connected)
- **Settings** — academy info, multi-branch, role permissions matrix, backup & restore, academic year, branding, audit log
- **Student Portal** & **Parent Portal** — scoped, read-oriented views
- **Extras**: dark mode, English/Telugu language toggle, responsive layout (mobile sidebar drawer), reduced-motion support, accessible focus states

## 4. Project structure

```
src/
  components/
    layout/        Sidebar, Topbar, DashboardLayout (shell + routing outlet)
    ui/             Reusable primitives: StatCard, Badge, Avatar, Modal, PageHeader...
  context/          AuthContext, ThemeContext (dark mode), LanguageContext (EN/TE)
  data/             mockData.js (all sample records), navConfig.js (role → menu map)
  pages/            One file per module (Dashboard, Students, Fees, ...)
  App.jsx           Route table + role-based route protection
  main.jsx          App entry, providers
tailwind.config.js  Brand tokens: royal / gold / ink color scales, Fraunces + Inter fonts
```

## 5. Connecting a real backend

This UI was built API-first so wiring it up is mostly find-and-replace:

1. **Auth** — `src/context/AuthContext.jsx` has a mock `login()`. Replace it with:
   ```js
   const res = await fetch('/api/auth/login', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ email, password, otp })
   })
   const { token, user } = await res.json()
   localStorage.setItem('token', token) // or an httpOnly cookie set by the server
   ```
   Your Express backend should issue a JWT with the user's role as a claim, and every protected route (Node/Express middleware) should verify it — mirroring the `roles: []` arrays already defined in `src/data/navConfig.js`.

2. **Data** — every page imports arrays from `src/data/mockData.js` (e.g. `students`, `feeRecords`, `leads`). Swap these for `fetch('/api/students')` calls inside a `useEffect`/React Query hook of your choice; the shape of each mock object matches what a PostgreSQL table for that entity would look like, so your API responses can map 1:1.

3. **Payments** — the "Collect Fee" modal in `src/pages/Fees.jsx` is UI-only. For Razorpay: create an order server-side (`/api/payments/create-order`), open Razorpay Checkout with the returned `order_id`, and verify the payment signature server-side before marking the fee as paid.

4. **Notifications** — `src/pages/Communication.jsx`'s "Send Now" button should POST to your backend, which fans out to SMS (e.g. Twilio/MSG91), WhatsApp Business API, email (SES/SendGrid) and web push providers.

5. **File storage** — document/photo uploads (student profiles, study materials) should POST to your backend, which streams to Firebase Storage or AWS S3 and stores the resulting URL in PostgreSQL.

## 6. Tech stack

| Layer | Choice |
|---|---|
| Frontend | React 18, React Router 6, Tailwind CSS |
| Charts | Recharts |
| Icons | lucide-react |
| Backend (bring your own) | Node.js + Express, PostgreSQL, JWT + RBAC |
| Payments (bring your own) | Razorpay |
| Storage (bring your own) | Firebase Storage or AWS S3 |

---
Built for **VIP eTechno Academy** — Royal Blue · White · Gold.
