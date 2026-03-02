🛠 Backend Issues Documentation
1️⃣ API: /my-batches/
✅ Current Response Structure
{
  "id": 18,
  "batch": {
    "id": 1,
    "batch_name": "Batch 1",
    "slug": "business-language-communication-batch-1",
    "price": "1.00",
    "final_price": 1,
    "discounted_price": null,
    "is_discounted": false,
    "start_date": "2026-02-04",
    "end_date": "2026-08-03",
    "enrollment_start_date": "2026-02-03T16:59:00Z",
    "enrollment_end_date": "2026-02-04T17:00:00Z",
    "max_students": 15,
    "live_sessions": [...]
  },
  "enrolled_at": "2026-02-19T09:07:42.947115Z",
  "completed_at": null,
  "is_active": true,
  "is_completed": false
}
❌ Issue

The API response does NOT include:

course_title

course_thumbnail

Currently, frontend is using the batch slug as a workaround to display something.

🎯 Expected Fix

The response should include:

batch: {
  ...
  course_title: "Business & Language Communication",
  course_thumbnail: "https://domain.com/media/courses/thumbnails/example.jpg"
}
2️⃣ API: /order/cart/
📚 Case A: BOOK Item
✅ Current Response
{
  "item_type": "BOOK",
  "item_details": {
    "id": 4,
    "title": "digital product management",
    "author": "Shahriar Jahan Rafi",
    "slug": "digital-product-management",
    "price": "1.00",
    "discounted_price": "1.00",
    "final_price": 1,
    "thumbnail": "/media/books/thumbnails/digital_product_management.jpg",
    "product_type": "PHYSICAL",
    "is_discounted": false,
    "is_featured": true,
    "is_in_stock": true,
    "stock": 200
  }
}
❌ Issue

thumbnail is returning relative path only:

/media/books/thumbnails/digital_product_management.jpg

It is NOT returning a full absolute URL.

Same issue applies to:

📘 Books

🎥 Recorded Courses

🎯 Expected Fix

Return full URL:

thumbnail: "https://domain.com/media/books/thumbnails/digital_product_management.jpg"
🎓 Case B: BATCH (Live Course)
✅ Current Response
{
  "id": 126,
  "item_type": "BATCH",
  "batch": 4,
  "book": null,
  "course": null,
  "item_details": {
    "id": 4,
    "batch_name": "Batch 2",
    "course_title": "Business & Language Communication",
    "slug": "business-language-communication-batch-2",
    "price": "50000.00",
    "final_price": 50000,
    "discounted_price": null,
    "start_date": "2026-02-11"
  }
}
❌ Issue

Batch items are NOT sending:

course_thumbnail

🎯 Expected Fix
item_details: {
  ...
  course_title: "Business & Language Communication",
  course_thumbnail: "https://domain.com/media/courses/thumbnails/business_language.jpg"
}
🔥 Summary of Required Fixes
API	Issue	Required Fix
/my-batches/	No course title	Include course_title
/my-batches/	No course thumbnail	Include course_thumbnail
/order/cart/ (BOOK)	Thumbnail not absolute URL	Return full absolute URL
/order/cart/ (Recorded Course)	Thumbnail not absolute URL	Return full absolute URL
/order/cart/ (BATCH)	No course thumbnail	Include course_thumbnail
⚠ Important Notes

All thumbnails must return absolute URLs, not relative paths.

Live course batches must include both:
course_title
course_thumbnail
Ensure consistency across:
Books
Recorded Courses
Live Batches
---------------