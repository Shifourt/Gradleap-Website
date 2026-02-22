# 📝 Quiz & Exam API Documentation

This document outlines the API endpoints required to fetch quiz questions and submit student attempts. All endpoints require the user to be authenticated via token (`Authorization: Token <token>`) and enrolled in the corresponding course/batch.

---

### 1. Check Quiz Status
When fetching a lesson's basic content, you can check if the user has already attempted the quiz and view their previous scores.

*   **Endpoint:** `GET /api/lessons/{lesson_id}/`

**Expected Fields in Response (if `lesson_type` == "QUIZ"):**
```json
{
  "id": 14,
  "title": "Module 1 Final Quiz",
  "lesson_type": "QUIZ",
  "quiz_duration": 30,           // Number of minutes allowed
  "quiz_pass_percentage": 80.0,  // Target percentage to pass
  "quiz_questions_count": 10,    // Total number of questions
  "is_quiz_attemt": true,        // TRUE if user already took this quiz
  "result": {                    // Usually null if `is_quiz_attemt` is false
      "id": 5,                   // Attempt ID
      "total_score": 50.0,       // Maximum possible points
      "earned_score": 40.0,      // Total points the user earned
      "passed": true             // Whether they met the `quiz_pass_percentage`
  }
}
```

---

### 2. Fetch Quiz Questions
Fetches the designated number of questions for the quiz. Questions are randomized on the backend if the total pool exceeds `quiz_questions_count`. *Note: The correct answers are purposely hidden from this payload.*

*   **Endpoint:** `GET /api/lessons/{lesson_id}/questions/`
*   **Method:** `GET`

**Success Response (`200 OK`):**
```json
[
  {
    "id": 1,
    "type": "SINGLE",          // Enums: 'SINGLE', 'MULTIPLE', 'TRUE_FALSE'
    "question": "What is the capital of France?",
    "description": "Optional paragraph to display alongside question.",
    "image": null,             // Absolute URL if image is attached
    "options": ["Paris", "London", "Berlin", "Rome"], 
    "point": 5.0               // Points awarded if answered correctly
  },
  {
    "id": 2,
    "type": "MULTIPLE", 
    "question": "Which of these are programming languages?",
    "description": "",
    "image": "https://domain.com/media/questions/code.jpg",
    "options": ["Python", "HTML", "Java", "CSS"], 
    "point": 10.0
  }
]
```

---

### 3. Submit Quiz Answers
Evaluate the student's choices. The backend automatically calculates points, determines if they passed, and permanently logs the attempt.

*   **Endpoint:** `POST /api/lessons/{lesson_id}/submit_quiz/`
*   **Method:** `POST`

**Request Payload:**
You must wrap all answered questions inside an `answers` object. The key is the `question_id` (as a string/integer) and the value is their selected answer (can be a string or a list of strings). 

```json
{
  "answers": {
    "1": "Paris",                         // SINGLE choice example
    "2": ["Python", "Java"],              // MULTIPLE choice example
    "3": "True"                           // TRUE_FALSE example
  }
}
```

**Success Response (`201 Created`):**
Returns the final graded profile showing pass/fail status and exact breakdown.
```json
{
  "id": 9,
  "user": 2,
  "quiz": 14,
  "total_score": 15.0,             // Total possible points
  "earned_score": 15.0,            // Points successfully earned
  "passed": true,                  // Automatically calculated PASS/FAIL
  "created_at": "2026-02-21T16:50:00Z",
  "attempt_answers": [             // Detailed breakdown per question submitted
    {
      "id": 24,
      "question": {
          "id": 1,
          "question": "What is the capital of France?",
          "point": 5.0
          // ... Full question object omitting hidden answers
      },
      "selected_answer": ["Paris"], // Always formatted as an array
      "is_correct": true,           // Did they get it totally right?
      "point": 5.0                  // Points earned for this specific question
    }
  ]
}
```

**Error Responses:**
*   `400 Bad Request`: `{ "error" : "Not a quiz lesson" }`
*   `400 Bad Request`: `{ "error" : "No answers provided" }`
*   `403 Forbidden`: User has no active enrollment to this exam's parent course/batch.
