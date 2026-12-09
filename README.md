# Disaster Alert and Community Notification System

**Module:** ST5007CEM Web Development  
**Author:** Ritesh Chand (Coventry University ID: 17103675 | Student ID: 250299)  
**Repository:** https://github.com/rikeshchand42-art/DISASTER-ALERT-----web-Project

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

## Demonstration Video Guide (English, 5:00 – 5:59)

1. **0:00 – 0:45 — Introduction & GitHub Commits**: Introduce the Disaster Alert & Community Notification System (Sprint 1 & Sprint 2), show the public GitHub repository and Conventional Commit history (`chore`, `feat`, `test`, `docs`).
2. **0:45 – 2:00 — Backend Middleware Walkthrough**: Show `securityHeaders.js`, `rateLimiter.js`, `validateRequest.js`, `logger.js`, `authMiddleware.js`, `notFound.js`, and `errorHandler.js` in `backend/src/middleware/`, and run `npm test` + `npm run dev`.
3. **2:00 – 3:00 — Frontend Folder Structure**: Walk through `frontend/src/` (`config`, `services`, `context`, `utils`, `components`, `pages`).
4. **3:00 – 4:00 — Landing Page Tour**: Demonstrate the responsive DisasterAlert landing page (`/`), sample alert feed, hazard coverage, features, and mobile navigation menu.
5. **4:00 – 5:15 — Registration, Terms & Conditions, and Login**: Open `/register`, test validation (including required Terms checkbox), open `/terms`, register a new user, verify redirect to `/dashboard`, sign out, and sign back in on `/login`.
6. **5:15 – 5:45 — Closing**: Show backend request logs (`logger.js`) and database record (`npm run db:show`) confirming `accepted_terms = true`.

