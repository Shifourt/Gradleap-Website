# 🚀 LMS API Documentation: My Books & PDF Reader API

This document provides developers with a guide on how to integrate the book reading functionality, specifically handling large PDF files efficiently using HTTP Range requests.

---

## 📚 1. My Books API
Endpoint: `/api/v1/my-books/`

### 1.1 List Purchased Books
*   **Method:** `GET`
*   **Action:** Returns a list of books the authenticated user has enrolled in.
*   **Response:**
    ```json
    [
      {
        "id": 1,
        "book_details": {
          "title": "Advanced Python for Data Science",
          "author": "John Doe",
          "thumbnail": "http://api.example.com/media/books/covers/python.jpg"
        },
        "enrolled_at": "2024-02-12T10:00:00Z"
      }
    ]
    ```

### 1.2 Get Book Reading Status
*   **Method:** `GET`
*   **URL:** `/api/v1/my-books/{enrollment_id}/`
*   **Action:** Fetches details of a specific book enrollment.

---

## 📖 2. Reading a Book (PDF Streaming)
Endpoint: `/api/v1/my-books/{enrollment_id}/read/`

This endpoint is optimized for large PDF files. It supports **HTTP Range** requests, allowing browsers to download only the necessary parts of the PDF (e.g., specific pages) rather than the whole file at once.

### 2.1 Standard Fetch
*   **Method:** `GET`
*   **Action:** Downloads the entire PDF.
*   **Headers Returned:**
    *   `Accept-Ranges: bytes`
    *   `Content-Type: application/pdf`

### 2.2 Range Request (Recommended for Large Files)
*   **Method:** `GET`
*   **Header Required:** `Range: bytes=start-end` (e.g., `bytes=0-1048575` for the first 1MB).
*   **Success Status:** `206 Partial Content`
*   **Description:** The server will stream only the requested byte range. This is essential for large books (50MB+) to prevent memory exhaustion and UI freezing.

---

## 🛠️ 3. Frontend Implementation Guide (Next.js / React)

### 3.1 Using PDF.js (Recommended)
When using a library like `pdf.js`, ensure you pass the URL directly to the worker. The browser's native `fetch` or the PDF worker will automatically handle the `Range` headers if the server advertises `Accept-Ranges: bytes`.

```javascript
// Example in a React component
const PDFReader = ({ enrollmentId, token }) => {
  const fileUrl = `${process.env.NEXT_PUBLIC_API_URL}/my-books/${enrollmentId}/read/`;

  return (
    <iframe
      src={`/pdfjs/web/viewer.html?file=${encodeURIComponent(fileUrl)}`}
      style={{ width: '100%', height: '800px' }}
    />
  );
};
```

### 3.2 Handling Authorization
Since the `read` API requires Token Authentication, you must ensure the request includes the `Authorization` header. If using an `<iframe>` or a direct link, you may need to:
1.  Pass the token as a query parameter (not recommended for security).
2.  **Preferred:** Download the first chunk via `fetch` with headers to verify access, or use a PDF library that supports custom request headers.

### 3.3 Security Note
*   The PDF is served with `Content-Disposition: inline`. This prevents automatic downloads and encourages browser-in-view reading.
*   `Cache-Control: no-cache` is set to ensure that revoked access is respected immediately.

---

## ✅ 4. Summary of Optimizations
- **Memory Efficient:** Large files are streamed from disk using chunk sizes of 8KB.
- **Fast UI:** Users can start reading the first page while the rest of the book loads in the background.
- **Standard Compliant:** Works with all modern PDF viewers that support HTTP Range (Chrome, Firefox, Safari, PDF.js).
