import hashlib
import time
import requests
import logging
from django.conf import settings

logger = logging.getLogger(__name__)

def hash_data(data):
    """
    Hashes data using SHA256 as required by Facebook CAPI.
    """
    if not data:
        return None
    return hashlib.sha256(str(data).strip().lower().encode('utf-8')).hexdigest()

def send_fb_purchase(browser_data, order=None, installment=None):
    """
    Sends a Purchase event to Facebook Conversions API (CAPI).
    Higher quality matching is achieved by combining user data + browser markers.
    Accepts either an 'order' or an 'installment' object and a 'browser_data' dict.
    """
    pixel_id = getattr(settings, 'FB_PIXEL_ID', None)
    access_token = getattr(settings, 'FB_ACCESS_TOKEN', None)

    if not pixel_id or not access_token:
        logger.warning("[CAPI] FB_PIXEL_ID or FB_ACCESS_TOKEN not configured in settings.")
        return False

    # Determine the context (Order or Installment)
    target_obj = order if order else installment
    if not target_obj:
        return False

    url = f"https://graph.facebook.com/v18.0/{pixel_id}/events"

    # 🏹 USER DATA (Hashed for privacy)
    user = target_obj.user if hasattr(target_obj, 'user') else target_obj.enrollment.user
    
    # 🕵️‍♂️ Robust Data Extraction (Prioritize direct fields over user profile)
    email_val = "customer@example.com"
    phone_val = "0000000000"
    
    if order:
        email_val = getattr(order, 'shipping_email', None) or (user.email if user else 'customer@example.com')
        phone_val = getattr(order, 'shipping_phone', None) or (getattr(user.profile, 'phone', None) if user and hasattr(user, 'profile') else '0000000000')
    elif installment:
        # For installments, we MUST have a user via the enrollment
        email_val = user.email
        phone_val = getattr(user.profile, 'phone', '0000000000') if hasattr(user, 'profile') else '0000000000'

    raw_email = str(email_val or "").lower().strip()
    raw_phone = str(phone_val or "").replace("+", "").replace(" ", "").replace("-", "")

    # 🕵️‍♂️ Name Splitting Logic (Meta REQUIRES fn and ln)
    full_name_val = getattr(order, 'shipping_name', None) or (user.get_full_name() if user else 'Customer')
    name_parts = str(full_name_val or "Customer").strip().split(' ')
    raw_fn = name_parts[0].lower() if len(name_parts) > 0 else "customer"
    raw_ln = name_parts[-1].lower() if len(name_parts) > 1 else ""

    user_data = {
        "em": [hash_data(raw_email)],
        "ph": [hash_data(raw_phone)],
        "fn": [hash_data(raw_fn)],
        "client_ip_address": browser_data.get('ip'),
        "client_user_agent": browser_data.get('user_agent'),
    }
    
    if raw_ln:
        user_data["ln"] = [hash_data(raw_ln)]

    # Add External ID if user is logged in
    if user:
        user_data["external_id"] = [hash_data(str(user.id))]

    # 🍪 BROWSER MARKERS (Essential for High-Quality Matching)
    fbp = browser_data.get('fbp')
    fbc = browser_data.get('fbc')
    if fbp: user_data["fbp"] = fbp
    if fbc: user_data["fbc"] = fbc

    # 💰 EVENT DATA
    # Generate a reliable URL using settings.FRONTEND_URL as a fallback
    frontend_url = getattr(settings, 'FRONTEND_URL', 'https://gradleap.org').rstrip('/')
    
    # Content IDs calculation
    content_ids = []
    if order:
        for item in order.items.all():
            item_id = "unknown"
            if item.course: item_id = str(item.course.id)
            elif item.batch: item_id = str(item.batch.id)
            elif item.book: item_id = str(item.book.id)
            elif item.bundle: item_id = str(item.bundle.id)
            content_ids.append(item_id)
        source_url = f"{frontend_url}/order-verify?tran_id={order.transaction_id}"
    else:
        # For installments, link to the parent course/batch
        enrollment = installment.enrollment
        item_id = "unknown"
        if enrollment.course: item_id = str(enrollment.course.id)
        elif enrollment.batch: item_id = str(enrollment.batch.id)
        elif enrollment.book: item_id = str(enrollment.book.id)
        content_ids = [item_id]
        source_url = f"{frontend_url}/installment-verify?tran_id={installment.transaction_id}"

    event_data = {
        "event_name": "Purchase",
        "event_time": int(time.time()),
        "action_source": "website",
        "event_id": target_obj.transaction_id, # Deduplication ID
        "event_source_url": source_url,
        "user_data": user_data,
        "custom_data": {
            "value": float(target_obj.total_amount if order else target_obj.amount),
            "currency": "BDT",
            "content_ids": content_ids,
            "content_type": "product"
        }
    }

    payload = {"data": [event_data]}
    
    # 🕵️‍♂️ TEST EVENT CODE (For real-time debugging in Events Manager)
    test_code = getattr(settings, 'FB_TEST_EVENT_CODE', None)
    if test_code:
        payload["test_event_code"] = test_code

    # 🚀 SEND TO META
    params = {
        "access_token": access_token,
    }

    try:
        res = requests.post(url, params=params, json=payload, timeout=10)
        json_res = res.json()
        
        if res.status_code == 200:
            logger.info("✅ [CAPI] Successfully fired Purchase event.")
            return True
        else:
            logger.error(f"❌ [CAPI] Facebook error: {json_res}")
            return False
            
    except Exception as e:
        logger.error(f"🔥 [CAPI] Critical failure sending event: {str(e)}")
        return False
