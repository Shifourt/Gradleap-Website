# 🎓 GradLeap — The Ultimate Learning & Career Ecosystem

<div align="center">
  <img width="1200" alt="GradLeap Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
  
  <p align="center">
    <strong>A high-performance Learning Management System (LMS) and e-commerce platform built for the next generation of learners.</strong>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white" alt="Django" />
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind" />
    <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  </p>
</div>

---

## 🌟 Overview

GradLeap is a full-stack Learning Management System (LMS) and e-commerce platform designed to bridge the gap between learning and career success. It provides a seamless experience for students to purchase courses, read digital books, track their progress, and engage with AI-powered career assistants.

### 🚀 Key Features

- **📚 Course & Book Store:** Integrated e-commerce marketplace for digital courses and interactive books.
- **🖥️ Student Dashboard:** A personalized "My Learning" hub to track enrollments (Recorded, Live, Books).
- **🧪 Interactive Learning:** Secure lessons, automated quizzes, and live session integrations.
- **🤖 LeapBot AI:** Advanced chatbot powered by Google Gemini for instant student support and career guidance.
- **🛡️ Secure Payments:** Robust checkout flow with payment verification and installment management.
- **🎫 Support System:** Full-featured ticketing system for student-instructor communication.
- **📰 Blog Ecosystem:** Featured articles and industry insights to keep students updated.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19 + Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Framer Motion (for premium animations)
- **State Management:** Zustand
- **Icons:** Lucide React

### Backend
- **Framework:** Django + Django REST Framework (DRF)
- **Database:** SQLite (Development) / PostgreSQL (Production)
- **Task Queue:** Django Q2 + Redis
- **AI Integration:** Google Generative AI (Gemini)
- **Admin UI:** Django Jazzmin (for a premium dashboard experience)

---

## 📁 Project Structure

```bash
.
├── backend/            # Django REST Framework application
│   ├── accounts/       # User profiles, OTP, and authentication
│   ├── courses/        # Course management and content delivery
│   ├── books/          # Digital bookstore and reader support
│   ├── orders/         # Cart system and payment processing
│   ├── support/        # Helpdesk and ticket management
│   └── blog_app/       # Blog and article management
├── frontend/           # React application
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Route-level page views
│   │   ├── store/      # Zustand state management
│   │   └── services/   # API interaction layers
│   └── public/         # Static assets
└── README.md
```

---

## ⚙️ Getting Started

### 1. Prerequisites
- **Node.js** (v18+)
- **Python** (v3.10+)
- **Redis** (for background tasks)

### 2. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Or `venv\Scripts\activate` on Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 📖 Documentation

For detailed API definitions and integration guides, please refer to:
- [GradLeap API Documentation](frontend/GradLeap_API_Documentation.md)
- [Quiz Implementation Guide](frontend/QUIZ_API_DOCUMENTATION.md)

---

<div align="center">
  <p>Built with ❤️ by the GradLeap Team</p>
</div>
