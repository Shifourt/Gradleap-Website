# 🚀 LMS API Documentation: Shopping Cart & Paystation Integration

This documentation covers the full flow for managing a shopping cart, performing a checkout using the **Paystation** payment gateway, and verifying the order status.

---

## 🔑 Authentication
All API requests (except the payment callback) require Token Authentication.
*   **Header:** `Authorization: Token <your_token_key>`
*   **Base URL:** `http://<your-domain>/api/v1`

---

## 🛒 1. Shopping Cart Management
Manage items before the user proceeds to checkout.

### 1.1 List Cart Items
*   **Method:** `GET`
*   **URL:** `/order/cart/`
*   **Description:** Get all items in the user's cart. Use `item_details` to show titles/images.

### 1.2 Add Item to Cart
*   **Method:** `POST`
*   **URL:** `/order/cart/`
*   **Body:**
    ```json
    {
      "item_type": "COURSE", // Choices: 'COURSE', 'BOOK', 'BATCH'
      "item_id": 5 // The ID of the course/book/batch
    }
    ```

### 1.3 Remove Item
*   **Method:** `DELETE`
*   **URL:** `/order/cart/{id}/`

### 1.4 Clear Total Cart
*   **Method:** `DELETE`
*   **URL:** `/order/cart/clear/`

---

## 💸 2. Checkout & Payment Initiation (Paystation)
This phase creates the order and gets the payment link.

### 2.1 Process Checkout
*   **Method:** `POST`
*   **URL:** `/order/orders/checkout/`
*   **Body Payload:**
    ```json
    {
      "shipping_name": "Full Name",
      "shipping_address": "Street Address",
      "shipping_city": "City",
      "shipping_postcode": "1234",
      "shipping_country": "Bangladesh",
      "shipping_phone": "017XXXXXXXX",
      "payment_method": "paystation" 
    }
    ```

### 2.2 Response (The Payment Link)
*   **Success (201 Created):**
    ```json
    {
      "id": 105,
      "total_amount": "5000.00",
      "final_amount": "4500.00",
      "status": "PENDING",
      "payment_info": {
        "status": "success",
        "GatewayPageURL": "https://paystation.com.bd/checkout/..." 
      }
    }
    ```
*   **Frontend Action:** Immediately redirect the user's browser to the `GatewayPageURL`.

---

## 🔄 3. Payment Verification & Finalizing
Once the user pays, Paystation will redirect them back to the frontend.

### 3.1 Verification Logic (Auto-Handling)
The system uses a **Unified Callback** endpoint. The gateway sends an `invoice_number` to:
`POST /order/orders/payment_callback/`

*   The server detects the `PS-` prefix for Paystation.
*   It verifies the transaction directly with the Paystation API.
*   If valid, the order status moves from `PENDING` to `COMPLETED`.

### 3.2 Frontend Verification Script
After the user is redirected back to your frontend "Success Page", you should call:
*   **Method:** `GET`
*   **URL:** `/order/orders/{id}/`
*   **Check:** Verify that `status == "COMPLETED"`.
*   **Next Step:** If completed, show a success message and unlock the "Go to Class" button.

---

## 📚 4. Accessing Purchased Content
After a successful `COMPLETED` order, the user is automatically enrolled. Use these endpoints to show their library:

*   **My Courses:** `GET /my-courses/`
*   **My Batches:** `GET /my-batches/`
*   **My Books:** `GET /my-books/`

---

## 🛠 Status Codes & Reference
| Status Code | Description |
| :--- | :--- |
| **`PENDING`** | Order created, awaiting payment. |
| **`COMPLETED`** | Payment successful, access granted. |
| **`FAILED`** | Payment rejected or canceled. |
| **`CANCELLED`** | Order manually cancelled. |
