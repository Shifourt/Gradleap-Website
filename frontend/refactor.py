import os
import shutil
import re
import glob

moves = {
    'Auth': ['Login.tsx', 'Register.tsx', 'VerifyOTP.tsx'],
    'Legal': ['PrivacyPolicy.tsx', 'RefundPolicy.tsx', 'TermsAndConditions.tsx'],
    'Main': ['AboutUs.tsx', 'FAQ.tsx', 'Home.tsx', 'LoadingPage.tsx', 'NotFound.tsx', 'UnderDevelopment.tsx'],
    'Books': ['books.tsx', 'BookDetail.tsx'],
    'Courses': ['Courses.tsx', 'courseDetail'],
    'Checkout': ['CheckoutPage.tsx', 'PaymentVerification.tsx'],
    'Services': ['Consultation.tsx', 'JobPlacementsSection.tsx', 'StudyAbroadPage.tsx']
}

src_pages = 'src/pages'
os.makedirs(src_pages, exist_ok=True)

# Create folders
for folder in moves.keys():
    os.makedirs(os.path.join(src_pages, folder), exist_ok=True)

# Move files
for folder, files in moves.items():
    for f in files:
        src = os.path.join(src_pages, f)
        dst = os.path.join(src_pages, folder, f)
        if os.path.exists(src):
            shutil.move(src, dst)

# Fix imports in all files inside src/pages
src_folders = ['components', 'utils', 'context', 'assets', 'hooks', 'routes', 'pages', 'api', 'store']

for root, _, files in os.walk(src_pages):
    for f in files:
        if not f.endswith('.tsx') and not f.endswith('.ts'):
            continue
            
        filepath = os.path.join(root, f)
        
        # Original depth was 3 (e.g., frontend/src/pages/Login.tsx = 4 parts, so relative to src is 1 level under pages)
        # relative path from frontend:
        parts = filepath.split('/')
        # parts is something like: ['src', 'pages', 'Auth', 'Login.tsx'] -> len 4
        # Original length was 3: ['src', 'pages', 'Login.tsx']
        
        # If it's a file from courseDetail, it was 4: ['src', 'pages', 'courseDetail', 'CourseDetail.tsx']
        # Now it's 5: ['src', 'pages', 'Courses', 'courseDetail', 'CourseDetail.tsx']
        
        with open(filepath, 'r') as file:
            content = file.read()
            
        new_content = content
        
        for sf in src_folders:
            # Simple substitution: prepend one '../' to references to src level folders
            # We look for match groups: `from '../components'` -> `from '../../components'`
            # Specifically we are bumping by EXACTLY one directory because everything was moved exactly one level deeper.
            # E.g. `src/pages/Login.tsx` -> `src/pages/Auth/Login.tsx` (1 level deeper)
            # E.g. `src/pages/courseDetail/CourseDetail.tsx` -> `src/pages/Courses/courseDetail/CourseDetail.tsx` (1 level deeper)
            
            # Pattern: matches (['"])(../)+{sf}
            # Because we moved exactly one level deep, we just add one '../' to ALL such imports.
            
            def replacer(match):
                quote = match.group(1)
                dots = match.group(2)
                return f"{quote}../{dots}{sf}"
                
            new_content = re.sub(f"(['\"])((\\.\\./)+){sf}", replacer, new_content)
            
        with open(filepath, 'w') as file:
            file.write(new_content)

print("Imports updated")
