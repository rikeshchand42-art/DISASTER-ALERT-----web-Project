# Disaster Alert and Community Notification System

**Module:** ST5007CEM Web Development  
**Author:** Ritesh Chand (Coventry University ID: 17103675 | Student ID: 250299)  
**Repository:** https://github.com/rikeshchand42-art/DISASTER-ALERT-----web-Project

---

## Sprint 4 Overview

Sprint 4 builds on the authentication and middleware foundation and adds:
1. **Full Frontend Pages**: `/` (Home), `/alerts` (Live Disaster Alerts CRUD), `/alerts/:id` (Alert Detail), `/shelters` (Emergency Shelters & Safe Zones), `/preparedness` (Preparedness Guides & Go-Bag Checklist), `/contacts` (Emergency Hotlines), `/profile` (Account & Password Settings), `/dashboard`, `/admin` (RBAC User Management), `/login`, `/register`, `/terms`.
2. **Strengthened Login & Registration Validation**: Client-side `onBlur` + submit validation, live password strength meter, and matching server-side complexity/phone/terms checks.
3. **Disaster Alerts CRUD (`/api/alerts`)**: Create, retrieve (with search/category/severity/status filters), update, and delete disaster alerts backed by PostgreSQL (`disaster_alerts` table).
4. **Role-Based Access Control (RBAC)**: Three roles (`user`, `responder`, `admin`) enforced in both backend middleware (`authorize(...)`) and frontend route/UI guards (`ProtectedRoute`).
5. **Clean Folder Structure**: Organized by `config/`, `controllers/`, `middleware/`, `models/`, `routes/`, `scripts/`, `utils/`, `tests/` on the backend and `config/`, `services/`, `context/`, `data/`, `utils/`, `components/{alerts,auth,landing,layout,ui}/`, `pages/` on the frontend.

### Sprint 4 RBAC Matrix

| Resource / Action | `user` (Citizen) | `responder` | `admin` |
| --- | --- | --- | --- |
| View Alerts (`/api/alerts`, `/alerts/:id`) | Allowed | Allowed | Allowed |
| Create & Edit Alerts (`POST`, `PUT /api/alerts`) | 403 Forbidden | Allowed | Allowed |
| Delete Alerts (`DELETE /api/alerts/:id`) | 403 Forbidden | 403 Forbidden | Allowed |
| Manage Users & Roles (`/api/users`, `/admin`) | 403 Forbidden | 403 Forbidden | Allowed |

### Sprint 4 Demonstration Video Guide (English, ≤ 5:59)

1. **0:00 – 0:45 — Introduction & GitHub Commits**: Introduce the Disaster Alert & Community Notification System (Sprint 4), show the GitHub repo and spaced commit history.
2. **0:45 – 1:45 — Folder Structure & Validation**: Walk through `backend/src/` and `frontend/src/`, then test `/register` validation (password strength meter, phone, required Terms checkbox) and `/login`.
3. **1:45 – 3:30 — Disaster Alerts CRUD**: Open `/alerts`, filter by severity/category, publish a new alert, view `/alerts/:id`, edit status, and delete as `admin`.
4. **3:30 – 4:45 — RBAC Demonstration**: Show `user` (read-only), `responder` (create/edit without delete), and `admin` (full CRUD + `/admin` User & Role Management).
5. **4:45 – 5:40 — Frontend Pages & Closing**: Tour `/shelters`, `/preparedness`, `/contacts`, `/profile`, and show `npm test` passing in the terminal.

---

## Sprint 2 Overview

Sprint 2 builds on Sprint 1's authentication API and adds:
1. **Backend Middleware** (`securityHeaders`, `rateLimiter`, `validateRequest`, enhanced `logger`, `authMiddleware`, `notFound`, `errorHandler`) plus `GET /api/terms` and registration `acceptedTerms` enforcement.
2. **Frontend Folder Structure** (`React 19 + Vite + Tailwind CSS v4 + React Router`) organized by `config/`, `services/`, `context/`, `utils/`, `components/ui/`, `components/layout/`, `components/landing/`, `components/auth/`, and `pages/`.
3. **Landing Page** (`/`) tailored for DisasterAlert with hero live-status feed preview, hazard coverage, platform capabilities, workflow steps, and call-to-action.
4. **Login and Registration Pages** (`/login`, `/register`) with client-side validation, password visibility toggle, API integration, and authenticated `/dashboard` view.
5. **Terms and Conditions** (`/terms`) accessible from navigation, footer, login, and the mandatory checkbox on registration.

## Folder Structure

```text

├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── tests/
│   │   └── middleware.test.js
│   └── src/
│       ├── config/
│       │   ├── db.js
│       │   └── initdb.js
│       ├── controllers/
│       │   ├── authController.js
│       │   └── termsController.js
│       ├── middleware/
│       │   ├── authMiddleware.js
│       │   ├── errorHandler.js
│       │   ├── logger.js
│       │   ├── notFound.js
│       │   ├── rateLimiter.js
│       │   ├── securityHeaders.js
│       │   └── validateRequest.js
│       ├── models/
│       │   └── userModel.js
│       ├── routes/
│       │   ├── authRoute.js
│       │   └── termsRoute.js
│       ├── scripts/
│       │   ├── resetUsers.js
│       │   ├── seedUsers.js
│       │   └── showUsers.js
│       └── utils/
│           ├── AppError.js
│           ├── token.js
│           └── validator.js
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   ├── .env.example
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── config/
│       │   └── env.js
│       ├── services/
│       │   ├── apiClient.js
│       │   └── authService.js
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── utils/
│       │   └── validators.js
│       ├── components/
│       │   ├── auth/AuthCard.jsx
│       │   ├── landing/
│       │   │   ├── AlertTypes.jsx
│       │   │   ├── CallToAction.jsx
│       │   │   ├── Features.jsx
│       │   │   ├── Hero.jsx
│       │   │   └── HowItWorks.jsx
│       │   ├── layout/
│       │   │   ├── Container.jsx
│       │   │   ├── Footer.jsx
│       │   │   ├── Layout.jsx
│       │   │   └── Navbar.jsx
│       │   └── ui/
│       │       ├── AlertBanner.jsx
│       │       ├── Badge.jsx
│       │       ├── Button.jsx
│       │       ├── Card.jsx
│       │       ├── Input.jsx
│       │       └── PasswordInput.jsx
│       └── pages/
│           ├── Dashboard.jsx
│           ├── Home.jsx
│           ├── Login.jsx
│           ├── NotFound.jsx
│           ├── Register.jsx
│           └── Terms.jsx
└── README.md
```

---

## Setup & Running Locally

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Update DB_PASSWORD and JWT_SECRET in .env
npm run seed
npm run dev
```

Run backend middleware unit tests:

```bash
cd backend
npm test
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

---

## Sprint 2 API Endpoints

| Method | Endpoint | Middleware | Description |
| --- | --- | --- | --- |
| `GET` | `/` | `securityHeaders`, `cors`, `logger` | API info |
| `GET` | `/api/health` | `apiLimiter` | Server health check |
| `GET` | `/api/about` | `apiLimiter` | Project & sprint metadata |
| `GET` | `/api/terms` | `apiLimiter` | Terms & Conditions sections |
| `POST` | `/api/auth/register` | `authLimiter`, `validateBody(validateRegister)` | Register user (requires `acceptedTerms: true`) |
| `POST` | `/api/auth/login` | `authLimiter`, `validateBody(validateLogin)` | Sign in and set JWT cookie |
| `POST` | `/api/auth/logout` | `apiLimiter` | Clear JWT cookie |
| `GET` | `/api/auth/me` | `protect` | Get logged-in user profile |
| `PUT` | `/api/auth/me` | `protect`, `validateBody(validateUpdateProfile)` | Update name, phone, location |
| `PUT` | `/api/auth/change-password` | `protect`, `validateBody(validateChangePassword)` | Update password |

---

