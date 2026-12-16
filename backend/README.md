# ⚙️ GradLeap Backend — Django REST API

This is the hardened, service-oriented backend for the GradLeap LMS. It manages complex business logic including multi-step payments, course delivery, and AI interactions through a decoupled architecture.

## 🚀 Architectural Features
- **Service Layer Pattern:** Business logic is isolated in dedicated services (e.g., `PaymentService`, `EnrollmentService`) to ensure DRY and maintainable code.
- **Unified Security:** Standardized permission classes and rate-limiters across all API endpoints.
- **Data Resilience:** Atomic transaction management for critical flows (Checkout, Enrollment) to prevent data corruption.
- **Performance Optimized:** Rigorous N+1 query reduction and database indexing for high-scale traffic.
- **Advanced Tracking:** Server-side event tracking via **Meta Conversions API (CAPI)**.
- **Task Management:** Django Q2 for asynchronous processing (emails, reports, data sync).

## 📂 App Breakdown
- `accounts`: Identity management, OTP-based MFA, and student profiles.
- `courses`: Learning content, unified serializers, and enrollment tracking.
- `books`: Physical and digital bookstore logic.
- `orders`: Hardened checkout flow via `PaymentService` (SSLCommerz/Paystation).
- `support`: Helpdesk and student-instructor ticketing.
- `admin_api`: Optimized dashboard data points for internal management.
- `blog_app`: SEO-optimized content delivery.

## 🛠️ Setup Instructions

### First time only

1. **Create the virtual environment and install packages:**

   ```bash
   cd backend
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```

2. **Create `backend/.env`** with a local development secret key. Without `SECRET_KEY`, Django refuses to start ("The SECRET_KEY setting must not be empty"):

   ```bash
   cat > .env <<'ENV'
   SECRET_KEY=dev-only-change-me
   DEBUG=True
   ALLOWED_HOSTS=localhost,127.0.0.1
   ENV
   ```

   For production, also set `DATABASE_URL` (PostgreSQL) and `REDIS_URL` (background tasks). Never commit `.env` to Git. See `backend/.env.example` for every variable.

   **Local checkout:** add `DEMO_PAYMENTS=True` (and `FRONTEND_URL=http://localhost:3000`) to `backend/.env`. Checkout then skips the real PayStation gateway and fulfils the order locally, so the full buy flow works on your computer. In production, remove it and set the real `PAYSTATION_MERCHANT_ID` / `PAYSTATION_PASSWORD`.

3. **Create the database tables:**

   ```bash
   python manage.py migrate
   ```

4. **Create your admin login** (see Admin Panels below):

   ```bash
   python manage.py createsuperuser
   ```

   It asks for a username, email, and password. This is the account you use to log in to both admin panels. Use a strong password in production; never share it or commit it anywhere.

5. **Start the server:**

   ```bash
   python manage.py runserver
   ```

   The API runs at `http://127.0.0.1:8000`. Stop it with `Ctrl+C`.

### Every time after that

No reinstall, no migrate. Just activate and run:

```bash
cd backend
source venv/bin/activate
python manage.py runserver
```

> **Windows:** use `python` instead of `python3`, and activate the venv with `venv\Scripts\activate`.
>
> **"No module named 'django'"?** Packages are not installed in this venv yet. Activate the venv, then run `pip install -r requirements.txt` once.

## 🔐 Admin Panels

GradLeap has **two** admin panels. Both use the same superuser account created with `createsuperuser` above. They are the most important screens for running the platform day to day, so keep the login safe.

### 1. Django Admin — `http://127.0.0.1:8000/admin/`

The built-in Django admin (Jazzmin theme, "GradLeap Services Admin"). This is the direct database-level panel:

- View, add, edit, and delete records for every app: accounts, courses, books, orders, support tickets, blog posts.
- Check payments and enrollments when something looks wrong.
- Manage users and permissions (staff / superuser flags).
- Best for: fixing data, checking raw records, emergency corrections.

Log in with the superuser **username + password**.

### 2. Frontend Control Center — `http://localhost:3000/admin/login`

The custom admin dashboard inside the React frontend ("Control Center — Authorized Personnel Only"), powered by the `admin_api` app. This is the day-to-day operations panel:

- Dashboard data points for internal management (sales, enrollments, content) without touching raw database tables.
- Safer for non-technical staff: only the actions the dashboard exposes are possible.
- Best for: daily operations, monitoring, and routine management.

Log in with the same superuser **username (or email) + password**. The account must be staff/superuser; a normal student account cannot enter.

### Admin account help

- **Forgot the password?** Reset it from the terminal:

  ```bash
  cd backend
  source venv/bin/activate
  python manage.py changepassword <username>
  ```

- **Need another admin?** Run `python manage.py createsuperuser` again, or promote an existing user in Django Admin → Users (tick **Staff status** and **Superuser status**).
- **Security rules:** strong unique password, never commit it, never share the superuser account with students, and remove staff access when someone leaves the team.

## 🌱 Demo / Showcase Data

To fill an empty local database with dummy content for showcasing:

```bash
cd backend
source venv/bin/activate
python manage.py seed_demo
```

This creates 4 course categories, 3 instructors, 6 courses (each with
3 modules, 9 lessons and a batch), 3 book categories, 4 books, 1 bundle,
2 blog posts and 1 free resource. Safe to run again — it updates the same
demo rows instead of duplicating them. Demo data only: never run it on a
production database with real students.

## 📖 Backend Patterns
- **Serializers:** Use unified serializers for consistent data manifestation.
- **Permissions:** Apply standard classes (e.g., `IsStudent`, `HasPurchasedCourse`).
- **Errors:** Standardized error response format across the entire API.

---

## 💎 Business Value of the Backend Hardening

We've moved beyond a basic API to a **Production-Grade Infrastructure**. Here’s what that means for the business:

- **100% Reliable Payments:** By using a `PaymentService`, we’ve isolated the most critical part of the app. If the cart has an issue, the checkout logic remains safe and untouched.
- **Accurate Marketing Data:** With **Meta CAPI**, we send sales data directly from our server to Meta. This bypasses ad-blockers and ensures your marketing campaigns have the most accurate data possible.
- **Zero Data Corruption:** Our **Atomic Transactions** ensure that when a student pays, their enrollment happens *instantly or not at all*. No more cases where a student pays but doesn't get access to the course.
- **Scalability:** The system is now optimized for thousands of simultaneous users without slowing down, thanks to N+1 query fixing and caching.

---
Built with Django 5.x | PostgreSQL Ready
