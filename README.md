# Cynbit Technologies — Smart Project Discovery & Requirement Builder

A full-stack prototype built for the **Full Stack Software Development Intern** technical assessment at **Cynbit Technologies** ([cynbit.in](https://www.cynbit.in/)).

---

## 1. Project Overview

The **Smart Project Discovery & Requirement Builder** upgrades Cynbit Technologies' client onboarding and lead-generation flow into an interactive, 6-step guided blueprint builder backed by a RESTful Node.js/Express API, MongoDB persistence, and an authenticated Admin Operations Dashboard.

Instead of replacing Cynbit's website, this feature integrates naturally into its visual design language (Material 3-inspired light surfaces `#f7fafa`, deep teal `#006067` primary accents, secondary blue `#12629d`, warm ochre `#774e00` highlights, `Plus Jakarta Sans` + `Manrope` typography, and pill-shaped controls) and extends the existing contact workflow.

---

## 2. Problem Identified

Inspection of the live website (`https://www.cynbit.in/` and `https://www.cynbit.in/contact`) from user and developer perspectives revealed:

1. **Unstructured Enquiry Capture**: The current `/contact` page ("The Blueprint.") collects only `Full Name`, `Email`, optional `Company`/`Industry`, and a single free-text `Your Message` textarea. Prospective clients must manually articulate technical requirements, features, stack expectations, budget, and timelines without guidance.
2. **Slower Technical Estimation**: Solution architects receive ambiguous leads requiring multiple back-and-forth calls before estimating scope or assigning engineering resources.
3. **Lack of Triage & Pipeline Visibility**: Enquiries submitted via the marketing form have no dedicated admin operations view for filtering, inspecting structured technical specs, or tracking lead lifecycle statuses (`New` → `Under Review` → `Completed`).

---

## 3. Proposed Improvement

Introduce a prominent **"Build Your Project"** workflow that guides prospective clients through six structured steps:

1. **Project Category** selection across Cynbit's service domains.
2. **Project Requirements** with dynamic feature list management and category-tailored quick suggestions.
3. **Technology Preferences** across Frontend, Backend, and Database layers (plus a `"Not sure – Recommend technologies"` option).
4. **Budget & Timeline** selection aligned with realistic INR project brackets and delivery cadences.
5. **Contact Details** with client-side and server-side validation.
6. **Project Summary & Confirmation** with step-level edit shortcuts, duplicate-submit protection, and persistent MongoDB storage.

All submitted blueprints flow directly into a JWT-protected **Admin Dashboard** (`/admin`) for triage, search/filtering, status updates, and deletion.

---

## 4. Features Implemented

- **6-Step Interactive Project Discovery Builder (`/build`)**:
  - Progress indicator with step jumping for visited steps.
  - Step 1: 8 selectable category cards with icons (`Website Development`, `Web Application`, `Mobile Application`, `AI Automation`, `SaaS Product`, `E-commerce Platform`, `Custom Software`, `Other`).
  - Step 2: Project name, description, problem statement, and dynamic add/remove feature chips (with category-specific quick-add suggestions).
  - Step 3: Multi-select technology stack options (`Frontend`, `Backend`, `Database`) plus `"Not sure – Recommend technologies"` mode.
  - Step 4: Selectable INR budget cards and target timeline cards.
  - Step 5: Validated contact form (`Full Name`, `Email`, `Phone`, optional `Company/Organization`).
  - Step 6: Structured blueprint summary with per-section **Edit** links, loading state, duplicate-submit lock, graceful error banners, and confirmation screen with MongoDB reference ID.
- **RESTful Backend API (`backend/`)**:
  - Express + Mongoose with centralized error handling, input sanitization/validation, CORS, Helmet security headers, and DB readiness guard (`503` when DB is unreachable).
- **MongoDB Persistence**:
  - Complete `Enquiry` schema with automatic `createdAt`/`updatedAt` timestamps and default `status: "New"`.
  - Supports external MongoDB / MongoDB Atlas via `MONGODB_URI`, plus optional local persistent embedded MongoDB (`USE_EMBEDDED_MONGO=true`) for zero-install local evaluation.
- **Protected Admin Dashboard (`/admin`)**:
  - JWT-authenticated sign-in (`POST /api/admin/login` + `GET /api/admin/verify`).
  - KPI cards: Total Enquiries, New, Under Review, Completed.
  - Search (client name, project name, email, company) + Category & Status filters.
  - Full detail modal, inline/modal status updates, and delete confirmation modal.

---

## 5. Technology Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React 18, Vite 7, React Router v6, Tailwind CSS v3, Lucide React |
| **Backend** | Node.js, Express 4, Helmet, CORS, Morgan, JSON Web Tokens (`jsonwebtoken`) |
| **Database** | MongoDB, Mongoose 8 (`mongodb-memory-server` optional persistent dev engine) |
| **Testing** | Node.js native `assert/strict` integration test runner (`backend/tests/api.test.js`) |

---

## 6. Application Architecture

```text
+-----------------------------------+        HTTP / JSON (REST + JWT)        +-----------------------------------+
|      Frontend (React + Vite)      |  <---------------------------------->  |     Backend (Express REST API)    |
|                                   |                                        |                                   |
|  - /         Overview & CTA       |   POST /api/enquiries (Public)         |  - Validators (Server-side)       |
|  - /build    6-Step Builder       |   POST /api/admin/login (JWT)          |  - Auth Middleware (Bearer JWT)   |
|  - /contact  Discovery Upgrade    |   GET/PATCH/DELETE /api/enquiries/*    |  - DB Readiness Guard (503)       |
|  - /admin    Protected Dashboard  |                                        |  - Centralized Error Handler      |
+-----------------------------------+                                        +-----------------+-----------------+
                                                                                               |
                                                                                               | Mongoose ODM
                                                                                               v
                                                                             +-----------------------------------+
                                                                             |         MongoDB Database          |
                                                                             |  Collection: enquiries            |
                                                                             |  (External URI or Persistent Dev) |
                                                                             +-----------------------------------+
```

---

## 7. Project Folder Structure

```text
cynbit-project-discovery/
├── backend/
│   ├── scripts/
│   │   └── setup-embedded-mongo.js    # Optional local MongoDB binary cache setup
│   ├── src/
│   │   ├── config/
│   │   │   ├── constants.js           # Canonical categories, tech, budgets, statuses
│   │   │   └── db.js                  # Mongoose connection & optional embedded MongoDB
│   │   ├── controllers/
│   │   │   ├── authController.js      # Admin login & session verification
│   │   │   └── enquiryController.js   # Enquiry CRUD & aggregate stats
│   │   ├── middleware/
│   │   │   ├── auth.js                # JWT Bearer verification middleware
│   │   │   ├── dbGuard.js             # 503 guard when MongoDB is disconnected
│   │   │   └── errorHandler.js        # ApiError & centralized JSON error handler
│   │   ├── models/
│   │   │   └── Enquiry.js             # Mongoose Enquiry schema
│   │   ├── routes/
│   │   │   ├── authRoutes.js          # /api/admin/*
│   │   │   └── enquiryRoutes.js       # /api/enquiries/*
│   │   ├── validators/
│   │   │   └── enquiryValidator.js    # Server-side payload & status validation
│   │   ├── app.js                     # Express app factory
│   │   └── server.js                  # HTTP server & graceful shutdown
│   ├── tests/
│   │   └── api.test.js                # Backend API & DB failure integration tests
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/
│   │   │   │   ├── AdminLogin.jsx
│   │   │   │   ├── DeleteConfirmModal.jsx
│   │   │   │   └── EnquiryDetailModal.jsx
│   │   │   ├── builder/
│   │   │   │   ├── ConfirmationScreen.jsx
│   │   │   │   ├── Step1Category.jsx
│   │   │   │   ├── Step2Requirements.jsx
│   │   │   │   ├── Step3TechStack.jsx
│   │   │   │   ├── Step4BudgetTimeline.jsx
│   │   │   │   ├── Step5Contact.jsx
│   │   │   │   └── Step6Summary.jsx
│   │   │   ├── CategoryIcon.jsx
│   │   │   ├── CynbitLogo.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── StepProgress.jsx
│   │   ├── constants/
│   │   │   └── builderOptions.js
│   │   ├── pages/
│   │   │   ├── AdminPage.jsx
│   │   │   ├── BuilderPage.jsx
│   │   │   ├── ContactPage.jsx
│   │   │   └── HomePage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── builderValidation.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## 8. Database Schema (`Enquiry`)

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `_id` | `ObjectId` | Auto | MongoDB document identifier |
| `projectName` | `String` | Yes | Trimmed, 2–120 chars |
| `projectCategory` | `String` | Yes | Enum of 8 project categories |
| `projectDescription` | `String` | Yes | Trimmed, 10–3000 chars |
| `problemStatement` | `String` | Yes | Trimmed, 10–2000 chars |
| `requiredFeatures` | `[String]` | Yes | Minimum 1 feature |
| `frontendTechnologies` | `[String]` | No | Subset of `React`, `Next.js`, `HTML/CSS/JavaScript` |
| `backendTechnologies` | `[String]` | No | Subset of `Node.js`, `Python`, `FastAPI`, `Django` |
| `databasePreferences` | `[String]` | No | Subset of `MongoDB`, `PostgreSQL`, `MySQL` |
| `recommendTechnologies` | `Boolean` | No | `true` when client chooses recommendation mode |
| `budget` | `String` | Yes | Enum of 5 INR budget ranges |
| `timeline` | `String` | Yes | Enum of 4 timeline options |
| `clientName` | `String` | Yes | Trimmed, 2–100 chars |
| `email` | `String` | Yes | Validated email, lowercase |
| `phone` | `String` | Yes | Validated phone (7–15 digits) |
| `companyName` | `String` | No | Default `""` |
| `status` | `String` | Yes | Enum: `New`, `Under Review`, `Completed` (default `New`) |
| `createdAt` | `Date` | Auto | Managed by Mongoose `timestamps: true` |
| `updatedAt` | `Date` | Auto | Managed by Mongoose `timestamps: true` |

---

## 9. API Documentation

### Health Check
- **`GET /api/health`**
  - `200 OK`: `{ "success": true, "database": "connected", ... }`
  - `503 Service Unavailable`: `{ "success": false, "database": "disconnected", ... }`

### Admin Authentication
- **`POST /api/admin/login`**
  - Body: `{ "email": "...", "password": "..." }`
  - `200 OK`: Returns `{ "success": true, "data": { "token": "<jwt>", "admin": { "email", "role" } } }`
  - `401 Unauthorized`: Invalid credentials
- **`GET /api/admin/verify`** *(Bearer Token Required)*
  - `200 OK`: Confirms active admin session

### Enquiries
- **`POST /api/enquiries`** *(Public)*
  - Validates project discovery payload and persists to MongoDB with `status: "New"`.
  - `201 Created`: Returns created enquiry document.
  - `400 Bad Request`: Returns field-level `errors` map.
- **`GET /api/enquiries`** *(Admin Bearer Token Required)*
  - Query params: `status`, `category`, `search`
  - `200 OK`: `{ "success": true, "count": N, "stats": { "total", "new", "underReview", "completed" }, "data": [...] }`
- **`GET /api/enquiries/:id`** *(Admin Bearer Token Required)*
  - `200 OK`: Single enquiry details; `400` invalid ID; `404` not found.
- **`PATCH /api/enquiries/:id/status`** *(Admin Bearer Token Required)*
  - Body: `{ "status": "New" | "Under Review" | "Completed" }`
  - `200 OK`: Returns updated enquiry document.
- **`DELETE /api/enquiries/:id`** *(Admin Bearer Token Required)*
  - `200 OK`: Deletes enquiry from MongoDB.

---

## 10. Installation & Environment Configuration

### Prerequisites
- **Node.js** `v18+` (verified on `v24.12.0`)
- **npm** `v9+`
- **MongoDB** (MongoDB Atlas URI, local `mongod`, or `USE_EMBEDDED_MONGO=true` for zero-setup local persistence)

### 1. Install Dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` in both `backend/` and `frontend/`:

**`backend/.env`:**
```env
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/cynbit_discovery
USE_EMBEDDED_MONGO=true
JWT_SECRET=your-secure-jwt-secret
ADMIN_EMAIL=admin@cynbit.in
ADMIN_PASSWORD=your-secure-admin-password
```

> **Note on MongoDB:** If you have MongoDB Atlas or a local `mongod` running, set `MONGODB_URI` to your connection string and set `USE_EMBEDDED_MONGO=false`. If no local MongoDB server is installed, setting `USE_EMBEDDED_MONGO=true` automatically persists data inside `backend/data/mongodb` using `mongodb-memory-server` (WiredTiger storage).

**`frontend/.env`:**
```env
VITE_API_BASE_URL=http://localhost:5000
```

---

## 11. Running Frontend & Backend

Start the backend API server:
```bash
cd backend
npm start
```
API runs at `http://localhost:5000`.

In a second terminal, start the frontend Vite app:
```bash
cd frontend
npm run dev
```
App runs at `http://localhost:5173`.

- **Project Discovery Builder**: `http://localhost:5173/build`
- **Admin Dashboard**: `http://localhost:5173/admin` (sign in using `ADMIN_EMAIL` and `ADMIN_PASSWORD` configured in `backend/.env`)

---

## 12. Testing Instructions

### Automated Backend Integration Tests
Tests DB outage (`503`), validation (`400`), creation (`201`), JWT auth (`401`/`200`), search/listing, status updates (`PATCH`), and deletion (`DELETE`):

```bash
cd backend
npm test
```

### Frontend Production Build Verification
```bash
cd frontend
npm run build
```

### Manual End-to-End Checklist
1. Open `http://localhost:5173/` and click **Build Your Project**.
2. Walk through Steps 1–6 (test empty-field errors, dynamic feature add/remove, tech stack toggles, and invalid email rejection).
3. Submit the enquiry on Step 6 and confirm the Reference ID screen appears.
4. Visit `http://localhost:5173/admin`, authenticate, confirm the enquiry appears under **Total** and **New**, open its detail modal, update status to **Under Review**, reload the page to verify persistence, test filters/search, and test deletion.

---

## 13. Screenshots

Key application views verified during end-to-end testing:
- **Home & "Build Your Project" Entry**: Cynbit light surface hero with ecosystem pillars and primary CTA.
- **6-Step Discovery Builder (`/build`)**: Progress bar, selectable category cards, dynamic feature chips, tech stack toggles, INR budget/timeline selectors, and editable summary.
- **Protected Admin Dashboard (`/admin`)**: JWT login gate, KPI metrics (`Total`, `New`, `Under Review`, `Completed`), search/category/status filters, detail modal, and status management.
