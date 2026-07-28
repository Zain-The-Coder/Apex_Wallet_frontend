# 🏦 Apex Wallet - Banking Ledger & Financial Transaction System

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.1-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/Security-Enterprise_Grade-00C853?style=for-the-badge&logo=shieldsdotio)](https://github.com/)

**Apex Wallet** is a high-security, enterprise-grade banking transaction and financial ledger system built on the **MERN** stack (MongoDB, Express, React, Node.js) with **Tailwind CSS v4**. 

It provides real-time balance tracking, idempotent funds transfer, ledger account freezing, balance confidentiality controls, comprehensive audit logs, and an admin system funding portal.

---

## 🌟 Key Features

### 🔐 1. Full-Spectrum Security & Authentication
- **Idempotency Protection**: Client and server-side `idempotencyKey` generation ensures transfers and system fund grants are executed exactly once, preventing double-spending and network duplicate submissions.
- **JWT & Bearer Token Interceptors**: Automatic bearer token injection via Axios request interceptors with HTTP-only cookie support.
- **Auth Guards (`ProtectedRoute`)**: Restricts unauthenticated access to core banking routes (`/accounts`, `/transactions`, `/admin`, `/settings`).
- **Live Password Strength Auditor**: Real-time evaluation of password complexity during user registration.
- **Balance Confidentiality Toggle**: Hide/reveal account balances on-demand to maintain privacy in public environments.

### 💳 2. Multi-Account Banking Ledger
- **Dynamic Account Types**: Create and manage multiple accounts per user (e.g., Checking, Savings, Investment).
- **Account Policy Controls**: Instant account freeze/unfreeze capability and international transfer authorization toggles.
- **Real-Time Balance Updates**: Query real-time balance data per account directly against ledger states.

### 💸 3. Instant Funds Transfer & Transaction Audit
- **Peer-to-Peer & Cross-Account Transfers**: Instant debit/credit posting across registered accounts.
- **Advanced Transaction Filtering**: Filter transaction logs by status (*Completed*, *Pending*, *Failed*), type (*Debit*, *Credit*, *Transfer*), or search queries.
- **Detailed Receipt Modal**: View detailed transaction breakdowns including Reference IDs, Sender/Receiver info, timestamps, and status indicators.

### 👑 4. System Admin Portal
- **System Liquidity & Initial Funding**: Admin dashboard to issue initial ledger funds to specific target accounts via `/api/transactions/system/initial-funds`.
- **System Metrics Oversight**: Monitor system transactions and verify network stability.

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | React 19.2 | Core UI rendering with React Hooks |
| **Build Tool & HMR** | Vite 8.1 | Lightning-fast bundler & dev server |
| **Styling & Design** | Tailwind CSS v4 | Dark mode glassmorphism UI & utility styles |
| **Routing** | React Router v7 | Client-side page navigation & route protection |
| **HTTP Client** | Axios 1.18 | API requests with automated interceptors |
| **Backend Integration** | MERN (Node/Express/MongoDB) | REST API & Ledger Backend |

---

## 📂 Project Architecture & Directory Map

```text
Apex_Wallet_frontend/
├── public/                 # Static public resources
├── src/
│   ├── components/         # Shared & layout components
│   │   ├── DashboardLayout.jsx # Main responsive sidebar & navigation wrapper
│   │   └── ProtectedRoute.jsx  # Security guard for authenticated routes
│   │
│   ├── context/            # Global React Context
│   │   └── AuthContext.jsx     # User authentication, token handling & session state
│   │
│   ├── pages/              # Primary view controllers & pages
│   │   ├── Home.jsx        # Landing page with product highlights & CTA
│   │   ├── Login.jsx       # User authentication portal
│   │   ├── Register.jsx     # User signup with real-time password strength meter
│   │   ├── Accounts.jsx    # Banking account overview & balance reveal controls
│   │   ├── Transactions.jsx # Idempotent transfer form & transaction ledger history
│   │   ├── Admin.jsx       # Admin portal for issuing system funds & ledger control
│   │   └── Settings.jsx    # Account security policies & profile settings
│   │
│   ├── services/           # Network & API services
│   │   └── api.js          # Centralized Axios instance with JWT interceptors
│   │
│   ├── App.jsx             # Central routing configuration & provider tree
│   ├── index.css           # Global Tailwind CSS v4 directives & theme styles
│   └── main.jsx            # React root DOM entrypoint
│
├── eslint.config.js        # Code quality & ESLint standards
├── package.json            # Project dependencies & scripts
├── vercel.json             # Vercel deployment configuration
└── vite.config.js          # Vite build plugin setup
```

---

## ⚡ API Endpoints Overview

The frontend communicates with the **Apex Wallet Express Backend**:

| Route Endpoint | Method | Description | Auth Required |
| :--- | :---: | :--- | :---: |
| `/api/auth/register` | `POST` | Register a new banking user | ❌ |
| `/api/auth/login` | `POST` | Authenticate user & receive JWT token | ❌ |
| `/api/auth/me` | `GET` | Verify current session and retrieve profile | ✅ |
| `/api/accounts` | `GET` | Fetch user's registered bank accounts | ✅ |
| `/api/accounts` | `POST` | Create a new checking/savings account | ✅ |
| `/api/transactions` | `GET` | Fetch transaction ledger history | ✅ |
| `/api/transactions` | `POST` | Execute idempotent money transfer | ✅ |
| `/api/transactions/system/initial-funds` | `POST` | Admin endpoint for issuing system liquidity | ✅ (Admin) |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `v18.x` or higher
- **npm** `v9.x` or higher
- Running instance of the **Apex Wallet Backend API**

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Zain-The-Coder/Apex_Wallet_frontend.git
cd Apex_Wallet_frontend
npm install
```

### 2. Configure Backend URL
By default, the frontend connects to the production backend: `https://apexwalletbackend-production.up.railway.app`.

To point to a local backend, you can set the `baseURL` in your browser console or `localStorage`:
```javascript
localStorage.setItem('baseURL', 'http://localhost:5000');
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

### 4. Build for Production
```bash
npm run build
```
The production bundle will be generated inside the `dist/` directory, ready for deployment on **Vercel**, **Netlify**, or **Railway**.

---

## 🔒 Security Highlights

> [!IMPORTANT]
> **Idempotent Transactions**: All fund transfer actions generate a unique `idempotencyKey` client-side (`idemp-<random>-<timestamp>`). If a request is retried due to a slow network connection, the server detects the key and prevents duplicate debits.

> [!NOTE]
> **Account Freeze Protocol**: Account freezing can be toggled per account directly from the dashboard, instantly blocking outgoing transaction authorizations.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more details.
