# 🎓 GradLeap — The Ultimate Learning & Career Ecosystem

<div align="center">
  
  <p align="center">
    <strong>A high-performance, resilient Learning Management System (LMS) and e-commerce platform built for the next generation of learners.</strong>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white" alt="Django" />
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge&logo=react-query&logoColor=white" alt="TanStack Query" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind" />
    <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  </p>
</div>

---

## 🌟 Overview

GradLeap is a full-stack Learning Management System (LMS) and e-commerce platform designed to bridge the gap between learning and career success. It leverages a modern, decoupled architecture to provide high-fidelity user experiences and a hardened, service-oriented backend.

### 🚀 Key Features

- **📚 Unified Marketplace:** Integrated e-commerce for digital courses, live batches, and physical books.
- **🖥️ Premium Dashboard:** A high-motion "My Learning" hub with intelligent progress tracking and active nav indicators.
- **⚡ Performance-First UI:** Zero Cumulative Layout Shift (CLS) using advanced skeleton loaders and optimized caching.
- **🛡️ Hardened Security:** Unified permission classes, atomic transaction management, and service-layer isolation.
- **🎫 Resilience System:** Global error boundaries and fail-safe initialization to prevent application crashes.
- **🎫 Advanced Tracking:** Meta Conversions API (CAPI) and Pixel integration for high-accuracy attribution.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19 + Vite
- **Data Management:** **TanStack Query (React Query)** — Optimized server-state caching.
- **Animations:** **Framer Motion** — Premium motion-first UX and micro-interactions.
- **Resilience:** Global ErrorBoundary & Skeleton Loaders.
- **State Management:** Zustand
- **Language:** TypeScript

### Backend
- **Framework:** Django 5.x + Django REST Framework (DRF)
- **Architecture:** **Service-Oriented Design** (Decoupled business logic in `services.py`).
- **Database:** SQLite (Dev) / PostgreSQL (Production)
- **Background Tasks:** Django Q2 + Redis
- **Security:** Unified permissions, rate-limiting, and atomic transactions.
- **Admin UI:** Django Jazzmin.

---

## 📁 Project Structure

```bash
.
├── backend/            # Service-oriented Django API
│   ├── accounts/       # Authentication & Profiles
│   ├── courses/        # Learning content & Serializers
│   ├── books/          # Digital & Physical bookstore
│   ├── orders/         # PaymentService & Checkout logic
│   ├── support/        # Helpdesk & Tickets
│   └── core/           # Main settings & URL routing
├── frontend/           # Motion-first React application
│   ├── src/
│   │   ├── components/ # Atomic UI & Skeletons
│   │   ├── hooks/      # Custom TanStack Query hooks
│   │   ├── pages/      # Dynamic views
│   │   └── utils/      # Meta Pixel & Utility helpers
│   └── public/         # Static assets
└── README.md
```

---

## 💡 Why these upgrades matter? (User-Friendly Guide)

If you're not a developer, here is a quick breakdown of how our latest technical upgrades improve the user experience:

- **🚀 Faster Loading (TanStack Query):** Instead of reloading the entire page every time, the app now "remembers" data you've already seen. It feels snappy and instant.
- **✨ No More Jitter (Skeleton Loaders):** You know when a page "jumps" while loading an image? We've fixed that. Beautiful gray placeholders hold the spot so the layout stays perfectly still.
- **💎 Premium Feel (Framer Motion):** Smooth transitions and subtle animations make the site feel like a high-end mobile app rather than a basic website.
- **🛡️ Bulletproof Reliability (ErrorBoundary):** If a single button or section has a bug, the entire app won't crash. You'll see a friendly "Try Again" message instead of a white screen.
- **🔐 Secure Payments (Service-Layer):** Our payment logic is now isolated and hardened, making it extremely secure and reducing the chance of failed orders.

---

## 🍴 Fork & Clone

Want to try GradLeap locally or build on it?

1. Click **Fork** at the top-right of this repo to copy it to your GitHub account.
2. Clone your fork:

```bash
git clone https://github.com/<your-username>/Gradleap-Website.git
cd Gradleap-Website
```

3. Follow the **Getting Started** setup instructions below — backend first, then frontend.

Found a bug or built something useful? Open an issue or send a pull request from your fork.

⭐ If GradLeap helped you or you like the project, please leave a star behind — it really helps.

---

## ⚙️ Getting Started

### 1. Prerequisites

- **Node.js** (v18+)
- **Python** (v3.10+, 3.12 recommended)
- **Redis** (optional — only needed in production; local dev falls back to in-memory cache and the Django ORM task broker)
- **macOS only:** `brew install cairo pkg-config` (needed to build `pycairo`, a dependency of `svglib`)

### 2. Backend Setup

**First time only** — create the virtual environment and install packages:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Create `backend/.env` with a local development secret key:

```bash
cat > .env <<'ENV'
SECRET_KEY=dev-only-change-me
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
ENV
```

Then create the database tables and start the server (SQLite is used by default; set `DATABASE_URL` for PostgreSQL). Run each command and wait for it to finish before the next:

```bash
python manage.py migrate
python manage.py runserver
```

**Every time after that** — no reinstall, no migrate. Just activate and run:

```bash
cd backend
source venv/bin/activate
python manage.py runserver
```

The API runs at `http://127.0.0.1:8000`. Stop it with `Ctrl+C`.

> **Windows:** use `python` instead of `python3`, and activate the venv with `venv\Scripts\activate`.

> **"No module named 'django'"?** The packages are not installed in this venv yet. Activate the venv, then run `pip install -r requirements.txt` once.

### 3. Frontend Setup

**First time only:**

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

**Every time after that:**

```bash
cd frontend
npm run dev
```

The frontend runs at `http://localhost:3000` and talks to the backend via `VITE_API_URL` in `frontend/.env`. For local development it must be:

```bash
VITE_API_URL=http://127.0.0.1:8000/api/v1
```

In production, set `VITE_API_URL=https://your-domain.com/api/v1` in your hosting dashboard instead. After changing `frontend/.env`, restart `npm run dev` — Vite only reads it at startup.

---

## 📖 Documentation

- [🔌 **Full API Endpoints List** (Commercial Reference)](API_ENDPOINTS.md)
- [📱 **Mobile App Developer Guide** (Flutter Integration)](MOBILE_APP_DEVELOPER_GUIDE.md)
- [GradLeap API Integration Guide](frontend/GradLeap_API_Documentation.md)
- [Backend In-Depth Guide](backend/README.md)
- [Meta Pixel & CAPI Setup](frontend/meta_tracking_docs.md)

---

<div align="center">
  <p>Built by <a href="https://shifathossain.vercel.app">Shifat Hossain</a> · <a href="https://www.linkedin.com/in/shifathere/">LinkedIn</a></p>
</div>
