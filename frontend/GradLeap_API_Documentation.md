# GradLeap API Documentation

This document lists all the API endpoints used in the GradLeap frontend, pointing to your local Django backend.

---

## 🚀 Local LMS API(Freelancer)
**Base URL:** `http://localhost:8000/api/v1`  
*(Defined via `VITE_API_URL`)*

### 🔐 Authentication & Profile
| Endpoint | Method | Visibility | Description |
| :--- | :--- | :--- | :--- |
| `/login/` | `POST` | **Public** | Authenticates a user and returns a token. |
| `/logout/` | `POST` | **Private** | Invalidates the current user session. |
| `/customer/register/` | `POST` | **Public** | Registers a new student account. |
| `/otp/verify/` | `POST` | **Public** | Verifies the OTP sent during registration. |
| `/otp/resend/` | `POST` | **Public** | Resends a registration OTP. |
| `/token-validator/` | `GET` | **Private** | Checks if the current auth token is still valid. |
| `/profile-update/` | `PATCH` | **Private** | Updates the user's profile details (includes photo uploads). |

### 🖥️ Student Dashboard (My Learning)
| Endpoint | Method | Visibility | Description |
| :--- | :--- | :--- | :--- |
| `/my-courses/` | `GET` | **Private** | Fetches the list of recorded courses enrolled by the user. |
| `/my-batches/` | `GET` | **Private** | Fetches the list of live batches enrolled by the user. |
| `/my-books/` | `GET` | **Private** | Fetches the list of books purchased by the user. |
| `/my-books/{enrollment_id}/read/` | `GET` | **Private** | Accesses the digital reader or downloads the book PDF. |

### 📚 Course Management
| Endpoint | Method | Visibility | Description |
| :--- | :--- | :--- | :--- |
| `/courses/` | `GET` | **Public** | Fetches all available courses. |
| `/courses/{slug}/` | `GET` | **Public** | Fetches full details for a specific course. |
| `/course-categories/` | `GET` | **Public** | Lists all available course categories. |

### 📖 Book Store
| Endpoint | Method | Visibility | Description |
| :--- | :--- | :--- | :--- |
| `/books/` | `GET` | **Public** | Lists all books available in the shop. |
| `/books/{slug}/` | `GET` | **Public** | Fetches details for a specific book. |
| `/book-categories/` | `GET` | **Public** | Lists all available book categories. |

### 🎓 Lessons & Content
| Endpoint | Method | Visibility | Description |
| :--- | :--- | :--- | :--- |
| `/lessons/{id}/` | `GET` | **Private** | Fetches secure lesson content (requires enrollment). |
| `/lessons/{id}/questions/` | `GET` | **Private** | Fetches quiz questions for a specific lesson. |
| `/lessons/{id}/submit_quiz/` | `POST` | **Private** | Submits quiz answers and returns the score/result. |
| `/live-sessions/{id}/` | `GET` | **Private** | Fetches details and join links for a live class session. |

### 🛒 Cart & Orders
| Endpoint | Method | Visibility | Description |
| :--- | :--- | :--- | :--- |
| `/order/cart/` | `GET` | **Private** | Fetches the current items in the user's cart. |
| `/order/cart/` | `POST` | **Private** | Adds a course or book to the cart. |
| `/order/cart/{id}/` | `DELETE` | **Private** | Removes a specific item from the cart. |
| `/order/cart/clear/` | `DELETE` | **Private** | Removes all items from the cart. |
| `/order/orders/checkout/` | `POST` | **Private** | Finalizes the purchase and creates an order. |
| `/order/orders/verify_payment/` | `POST` | **Private** | Verifies payment status after a transaction. |

### 🛠️ Support & Other
| Endpoint | Method | Visibility | Description |
| :--- | :--- | :--- | :--- |
| `/instructors/` | `GET` | **Public** | Lists all platform instructors. |
| `/support/ticket-categories/` | `GET` | **Public** | Lists categories for support tickets. |
| `/support/my-tickets/` | `GET` | **Private** | Lists all support tickets for the current user. |
| `/support/my-tickets/` | `POST` | **Private** | Creates a new support ticket with attachments. |
| `/support/my-tickets/{id}/` | `GET` | **Private** | Fetches ticket details and chat history. |
| `/support/my-tickets/{id}/reply/` | `POST` | **Private** | Sends a reply to an existing support ticket. |
| `/consultation-request/` | `POST` | **Public** | Submits a request for an expert consultation. |

---

## 🌐 Services API (Blogs & AI)
**Base URL:** `http://localhost:8000 || https://api.gradleap.org`  
*(Defined via `VITE_SERVICES_API_URL`)*

| Endpoint | Method | Visibility | Description |
| :--- | :--- | :--- | :--- |
| `/blogs/` | `GET` | **Public** | Lists all published blog articles. |
| `/blogs/featured/` | `GET` | **Public** | Fetches the top featured blog posts. |
| `/blogs/{slug}/` | `GET` | **Public** | Fetches full article content for a specific blog. |
| `/blogs/{slug}/comments/` | `POST` | **Private** | Submits a new comment (requires auth). |
| `/submit-request/` | `POST` | **Public** | Submits a career service request. |
| `/chat/` | `POST` | **Public** | Communicates with the LeapBot AI chatbot particles. |
