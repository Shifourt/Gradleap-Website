"""Seed dummy showcase data: categories, instructors, courses (+modules,
lessons, batches), books, a bundle, blog posts and a free resource.

Usage:
    python manage.py seed_demo

Safe to run more than once: everything is matched by slug, so re-running
updates the same demo rows instead of duplicating them. Demo data only —
do not run on a production database with real students.
"""
from datetime import date, timedelta
from decimal import Decimal

from django.core.management.base import BaseCommand
from django.utils.text import slugify

from blog_app.models import Category as BlogCategory, Post
from books.models import Book, BookCategory
from bundles.models import Bundle
from courses.models import Batch, Course, CourseCategory, CourseModule, Lesson
from instructors.models import Instructor
from resources.models import FreeResource

COURSE_CATEGORIES = [
    "Web Development",
    "Digital Marketing",
    "Business & Career",
    "Design",
]

INSTRUCTORS = [
    ("Demo Instructor One", "Lead instructor", "Full-stack developer and mentor."),
    ("Demo Instructor Two", "Instructor", "Digital marketing specialist."),
    ("Demo Instructor Three", "Corporate Coach", "Career and business coach."),
]

# title, category, type, price, discounted_price, featured, short description
COURSES = [
    ("Complete Web Development Bootcamp", "Web Development", "RECORDED", "6000", "2999", True,
     "HTML, CSS, JavaScript, React and Django — build real projects from zero."),
    ("React & Next.js Masterclass", "Web Development", "LIVE", "8000", "4499", True,
     "Live cohort: modern React, Next.js, APIs and deployment."),
    ("Digital Marketing Fundamentals", "Digital Marketing", "RECORDED", "4000", "1999", True,
     "SEO, social media, ads and analytics for beginners."),
    ("Facebook & Google Ads Mastery", "Digital Marketing", "LIVE", "5000", None, False,
     "Run profitable ad campaigns step by step, live with a mentor."),
    ("Freelancing Career Roadmap", "Business & Career", "RECORDED", "3500", "1499", True,
     "Profile, proposals, pricing and client communication that wins work."),
    ("UI/UX Design Essentials", "Design", "RECORDED", "4500", "2499", False,
     "Figma, design systems and portfolio-ready case studies."),
]

BOOK_CATEGORIES = ["Programming", "Marketing", "Career"]

# title, category, author, type, price, discounted_price, pages
BOOKS = [
    ("JavaScript: The Practical Guide", "Programming", "Demo Author", "DIGITAL", "800", "499", 320),
    ("React in Action (Demo Edition)", "Programming", "Demo Author", "PHYSICAL", "1200", None, 410),
    ("Digital Marketing Playbook", "Marketing", "Demo Author", "DIGITAL", "650", "399", 210),
    ("Freelancer's Handbook", "Career", "Demo Author", "PHYSICAL", "900", "699", 180),
]

BLOG_POSTS = [
    ("How to Start Learning Web Development in 2027",
     "A simple roadmap for complete beginners: what to learn first, and what to skip."),
    ("5 Freelancing Mistakes Beginners Make",
     "Avoid the common traps that cost new freelancers their first clients."),
]


class Command(BaseCommand):
    help = "Create dummy showcase data (categories, courses, books, bundle, blog)."

    def handle(self, *args, **options):
        categories = {}
        for name in COURSE_CATEGORIES:
            categories[name], _ = CourseCategory.objects.update_or_create(
                slug=slugify(name), defaults={"name": name})

        instructors = []
        for i, (name, designation, about) in enumerate(INSTRUCTORS):
            instructor, _ = Instructor.objects.update_or_create(
                name=name,
                defaults={"designation": designation, "about": about,
                          "bio": about, "order": i, "is_active": True})
            instructors.append(instructor)

        today = date.today()
        courses = []
        for i, (title, cat, ctype, price, discounted, featured, short) in enumerate(COURSES):
            course, _ = Course.objects.update_or_create(
                slug=slugify(title),
                defaults={
                    "title": title,
                    "category": categories[cat],
                    "course_type": ctype,
                    "price": Decimal(price),
                    "discounted_price": Decimal(discounted) if discounted else None,
                    "is_discounted": bool(discounted),
                    "is_featured": featured,
                    "is_active": True,
                    "short_description": short,
                    "description": short + "\n\nDemo course created for showcase. "
                                   "Replace this text with the real curriculum.",
                })
            course.instructors.set([instructors[i % len(instructors)]])
            courses.append(course)

            for m in range(1, 4):
                module, _ = CourseModule.objects.update_or_create(
                    course=course, order=m,
                    defaults={"title": f"Module {m}: Getting Started Part {m}",
                              "description": "Demo module."})
                for lesson_no in range(1, 4):
                    Lesson.objects.update_or_create(
                        module=module, order=lesson_no,
                        defaults={
                            "title": f"Lesson {m}.{lesson_no}: Demo Topic",
                            "lesson_type": "VIDEO",
                            "video_duration": "10:30",
                            # Placeholder video so the player works in showcase
                            "video_url": "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
                            "is_preview": lesson_no == 1,
                            "content": "Demo lesson content.",
                        })

            Batch.objects.update_or_create(
                course=course, batch_name="Demo Batch 1",
                defaults={
                    "start_date": today + timedelta(days=14),
                    "end_date": today + timedelta(days=104),
                    "enrollment_start_date": today,
                    "enrollment_end_date": today + timedelta(days=13),
                    "max_students": 50,
                })

        book_categories = {}
        for name in BOOK_CATEGORIES:
            book_categories[name], _ = BookCategory.objects.update_or_create(
                slug=slugify(name), defaults={"name": name})

        books = []
        for title, cat, author, ptype, price, discounted, pages in BOOKS:
            book, _ = Book.objects.update_or_create(
                slug=slugify(title),
                defaults={
                    "title": title, "category": book_categories[cat],
                    "author": author, "product_type": ptype,
                    "price": Decimal(price),
                    "discounted_price": Decimal(discounted) if discounted else None,
                    "is_discounted": bool(discounted),
                    "pages": pages, "language": "Bengali",
                    "stock": 25 if ptype == "PHYSICAL" else 0,
                    "is_featured": True, "is_active": True,
                    "description": "Demo book created for showcase.",
                })
            books.append(book)

        bundle, _ = Bundle.objects.update_or_create(
            slug="web-developer-starter-bundle",
            defaults={"title": "Web Developer Starter Bundle",
                      "description": "Demo bundle: bootcamp course + JavaScript book.",
                      "discount_percentage": Decimal("20"), "is_active": True})
        bundle.courses.set(courses[:1])
        bundle.books.set(books[:1])

        blog_category, _ = BlogCategory.objects.update_or_create(
            slug="career-tips", defaults={"name": "Career Tips"})
        for title, excerpt in BLOG_POSTS:
            Post.objects.update_or_create(
                slug=slugify(title),
                defaults={"title": title, "category": blog_category,
                          "excerpt": excerpt,
                          "content": f"<p>{excerpt}</p><p>Demo blog post for showcase.</p>",
                          "status": "PUBLISHED", "is_featured": True,
                          "cover_image": "blog_covers/demo-cover.jpg"})

        FreeResource.objects.update_or_create(
            slug="free-web-development-roadmap",
            defaults={"title": "Free Web Development Roadmap (PDF)",
                      "description": "Demo free resource for showcase.",
                      "pdf_file": "resources/pdfs/demo-roadmap.pdf",
                      "is_active": True})

        self.stdout.write(self.style.SUCCESS(
            f"Demo data ready: {len(categories)} course categories, "
            f"{len(instructors)} instructors, {len(courses)} courses "
            f"(3 modules + 9 lessons + 1 batch each), "
            f"{len(book_categories)} book categories, {len(books)} books, "
            f"1 bundle, {len(BLOG_POSTS)} blog posts, 1 free resource."))
