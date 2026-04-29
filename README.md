# EduPro CC Web System

A modern and elegant Vue 3 + Firebase-based web application for EduPro Learning & Innovation College CC. This system supports role-based access for Admins, Consultants, and Customers. It includes features such as assignment uploads, consultant dashboards, customer tracking, rating systems, analytics, payment management, quotation generation, and more.

## Tech Stack

- **Frontend:** Vue 3, Vite, Tailwind CSS, Firebase SDK
- **Backend:** Firebase Authentication, Firestore, Cloud Functions
- **Deployment:** Firebase Hosting
- **Notifications & Emails:** Firebase Cloud Messaging, EmailJS/SendGrid

---

## Features

### General
- Responsive and elegant landing page with parallax effects and CTA
- Mobile-optimized navigation and UX
- Fully documented component structure

### Authentication
- Firebase Authentication with Email/Password
- Role-based dashboard routing
- Password reset and consultant first-time password change enforcement

### Admin
- Dashboard with analytics (line charts, performance tracking)
- Consultant management (register consultants, send invite, view profiles)
- Assignments and customer data overview
- Notification history
- Payment and balance sheet management
- Quote generator with discount calculator
- Deadline tracker with color-coded alerts

### Consultant
- Personalized dashboard
- View assigned customers and uploaded work
- Mark progress and update notes
- Submit performance reports
- Receive reminders and feedback

### Customer
- Dashboard with assignment tracking
- Upload assignments/research
- View consultant feedback
- Edit submissions
- Star-rating system for consultant services
- View invoices and payment status

---

## Project Structure

```bash
edupro-cc/
├── public/
├── src/
│   ├── assets/              # Images, logo, fonts
│   ├── components/          # Shared Vue components
│   ├── pages/               # View-level pages (Dashboard, Landing, etc.)
│   ├── layouts/             # AuthLayout, AdminLayout, etc.
│   ├── router/              # Role-based navigation guards
│   ├── store/               # Pinia/Vuex stores
│   ├── utils/               # Helper functions
│   ├── firebase/            # Firebase init and services
│   └── App.vue
├── functions/               # Firebase Cloud Functions
├── .firebaserc
├── firebase.json
├── vite.config.js
└── README.md
"# edupro-2025" 
"# edupro-website" 
