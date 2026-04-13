# GradLeap Meta Tracking Documentation (Hybrid CAPI + Pixel)

This document outlines how Meta Conversions API (CAPI) and Meta Pixel are integrated into GradLeap. **DO NOT add manual events via Meta Event Setup Tool**, as it will conflict with this custom high-fidelity setup.

---

## 🏗️ Architecture Overview
GradLeap uses a **Hybrid Tracking** approach. Every critical event (like a purchase) is sent from both the **Browser (Pixel)** and the **Server (CAPI)**. 

### 🛡️ Why Hybrid?
- **Server (CAPI)** ensures 100% data reliability even if the user has an Ad-Blocker.
- **Browser (Pixel)** provides cookie data (`fbp`/`fbc`) for better audience matching.
- **Deduplication**: We use a `transaction_id` as a "Handshake" to ensure Meta doesn't count the same sale twice.

---

## 📍 Event Locations (Where is the code?)

### 1. Global Wrapper (The Core)
- **File**: `frontend/src/utils/pixel.ts`
- **Function**: `fbEvent(name, data, eventId)`
- **Purpose**: This is the single source for all Pixel events. It handles the `eventID` wrapping required for deduplication.

### 2. Purchase Event (Success Page)
- **File**: `frontend/src/pages/Checkout/PaymentVerification.tsx`
- **Logic**: Once the backend returns `status: "success"`, we fire `fbEvent('Purchase', { value, currency, ... }, transaction_id)`.
- **Deduplication**: The `transaction_id` is passed as the 3rd argument.

### 3. Server-Side Purchase (CAPI)
- **File**: `backend/utils/meta_api.py` (Function: `send_fb_purchase`)
- **Internal Call**: Triggered in `backend/orders/views.py` inside `VerifyPaymentView`.
- **Identity Data**: Sends hashed Email, Phone, First Name, Last Name, and External ID.
- **Deduplication**: Sends the same `transaction_id` as the Pixel.

### 4. AddToCart Event
- **File**: `frontend/src/components/CourseCard.tsx`
- **Logic**: Fired when a user clicks on a course to view/add. It uses a session-unique ID for deduplication.

---

## 💻 The Code (Reference)

### 1. The Global Wrapper (`pixel.ts`)
This utility ensures every event follows the same structure and includes the `eventID` for deduplication.

```typescript
export const fbEvent = (name: string, data: Record<string, any> = {}, eventId?: string) => {
  if (typeof window.fbq === 'function') {
    if (eventId) {
      // Standard Meta signature for deduplication
      window.fbq('track', name, data, { eventID: eventId });
    } else {
      window.fbq('track', name, data);
    }
  }
};
```

### 2. Purchase Handshake (`PaymentVerification.tsx`)
This is how we capture the transaction ID from the backend and pass it to the Pixel.

```typescript
// Inside PaymentVerification success block
const eventId = String(res.tran_id); 
fbEvent('Purchase', {
    value: Number(res.amount || 0),
    currency: 'BDT',
    content_ids: res.order_items?.map((item) => item.slug),
    content_type: 'product',
    transaction_id: eventId
}, eventId); // Shared ID passes here
```

### 3. Server-Side Hashing (`meta_api.py`)
This is how we secure user data and send the matching signal from the server.

```python
# Server-side deduplication and hashing
def send_fb_purchase(request, order=None, user=None):
    user_data = {
        "em": [hash_data(email)],
        "ph": [hash_data(phone)],
        "fn": [hash_data(first_name)],
        "ln": [hash_data(last_name)],
        "external_id": [hash_data(str(user.id))],
    }
    
    event_data = {
        "event_name": "Purchase",
        "event_id": order.transaction_id, # Must match Pixel ID
        "user_data": user_data,
        "custom_data": {
            "value": float(order.total_amount),
            "currency": "BDT"
        }
    }
    # Payload sent via Meta Graph API
```

---
**Status**: 🚀 High-Fidelity Hardened
**Support**: If you need to track a new button, add the `fbEvent` call in the code, do not use the UI tool.
