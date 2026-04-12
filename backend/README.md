# ⚙️ GradLeap Backend — Django REST API

This is the backend service for the GradLeap LMS. It handles authentication, course management, payments, and AI integrations.

## 🚀 Features
- **RESTful API:** Powered by Django REST Framework.
- **Authentication:** Custom user model with OTP-based registration and JWT/Token auth.
- **Task Management:** Django Q2 for background emails and processing.
- **AI Integration:** LeapBot powered by Google Gemini.
- **Admin Dashboard:** Styled with Django Jazzmin.

## 🛠️ Setup Instructions

1. **Environment:**
   Create a `.env` file based on the logic in `core/settings.py`.
   
2. **Installation:**
   ```bash
   python -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```

3. **Database & Migrations:**
   ```bash
   python manage.py migrate
   python manage.py createsuperuser
   ```

4. **Run Server:**
   ```bash
   python manage.py runserver
   ```

## 📂 App Breakdown
- `accounts`: User management, OTP, and profiles.
- `courses`: Recorded and Live course logic.
- `books`: Digital book store and accessibility.
- `orders`: Cart, checkout, and SSLCommerz/Paystation integrations.
- `support`: Student ticket system.
- `blog_app`: Blog and content management.
- `instructors`: Instructor profiles and data.

---
Built with Django 5.x
