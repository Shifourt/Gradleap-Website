While editing an Instructor in the Admin Panel, the following fields are being entered:

✅ Fields Being Input in Backend (Admin Panel)

Full Name
Phone Number
Email Address
Profile Photo
About (Summary)
Bio (Detailed)
(As shown in the provided screenshot)

📡 Current API Response (Instructor Data)
{
  "id": 8,
  "name": "Farzana Karim Hridi",
  "email": "farzana@gmail.com",
  "username": "0213123",
  "occupation": null,
  "photo": "http://lms.foritbd.com/media/user_photo/Farzana_Karim.jpeg"
}
❌ Issue

The API is only returning:
id
name
email
username
occupation
photo

But it is NOT returning:
about (summary)
bio (detailed description)
phone_number
Any additional instructor-related fields entered in the backend
So although the backend stores more information, the API response is incomplete.