import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './adminComponents/Layout';
import { AdminProtectedRoute } from './adminComponents/AdminProtectedRoute';
import { Loader2 } from 'lucide-react';

// ⚡️ Lazy Load Every Admin Page (Student load will be 0kb for these)
import { SupportTickets } from './adminPages/SupportTickets';
import { CourseDetails } from './adminPages/CourseDetails';
const Overview = lazy(() => import('./adminPages/Overview').then(m => ({ default: m.Overview })));
// const SupportTickets = lazy(() => import('./adminPages/SupportTickets').then(m => ({ default: m.SupportTickets })));
const Courses = lazy(() => import('./adminPages/Courses').then(m => ({ default: m.Courses })));
const Books = lazy(() => import('./adminPages/Books').then(m => ({ default: m.Books })));
const Students = lazy(() => import('./adminPages/Students').then(m => ({ default: m.Students })));
const Instructors = lazy(() => import('./adminPages/Instructors').then(m => ({ default: m.Instructors })));
const QuizAttempts = lazy(() => import('./adminPages/QuizAttempts').then(m => ({ default: m.QuizAttempts })));
const Consultations = lazy(() => import('./adminPages/Consultations').then(m => ({ default: m.Consultations })));
const Orders = lazy(() => import('./adminPages/Orders').then(m => ({ default: m.Orders })));
const CourseCategories = lazy(() => import('./adminPages/CourseCategories').then(m => ({ default: m.CourseCategories })));
const BookCategories = lazy(() => import('./adminPages/BookCategories').then(m => ({ default: m.BookCategories })));
const TicketCategories = lazy(() => import('./adminPages/TicketCategories').then(m => ({ default: m.TicketCategories })));
const Enrollments = lazy(() => import('./adminPages/Enrollments').then(m => ({ default: m.Enrollments })));
const AdminLogin = lazy(() => import('./adminPages/AdminLogin').then(m => ({ default: m.AdminLogin })));
// const CourseDetails = lazy(() => import('./adminPages/CourseDetails').then(m => ({ default: m.CourseDetails })));
const QuizQuestions = lazy(() => import('./adminPages/QuizQuestions').then(m => ({ default: m.QuizQuestions })));
const Blogs = lazy(() => import('./adminPages/Blogs').then(m => ({ default: m.Blogs })));
const BlogCategories = lazy(() => import('./adminPages/BlogCategories').then(m => ({ default: m.BlogCategories })));
const BlogComments = lazy(() => import('./adminPages/BlogComments').then(m => ({ default: m.BlogComments })));
const PromoCodes = lazy(() => import('./adminPages/PromoCodes').then(m => ({ default: m.PromoCodes })));
const OverdueInstallments = lazy(() => import('./adminPages/OverdueInstallments').then(m => ({ default: m.OverdueInstallments })));
const ServiceRequests = lazy(() => import('./adminPages/ServiceRequests').then(m => ({ default: m.ServiceRequests })));
const Resources = lazy(() => import('./adminPages/Resources').then(m => ({ default: m.Resources })));
const Bundles = lazy(() => import('./adminPages/Bundles').then(m => ({ default: m.Bundles })));

const AdminLoader = () => (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">GradLeap CMS</p>
    </div>
);

/* -------------------- */
/* Admin App Component  */
export default function AdminApp() {
    // Dynamic basename handling:
    // If the URL is admin.gradleap.org/ or localhost/admin.html, we use '/'
    // If it's gradleap.org/admin, we use '/admin'
    const isSubdomain = window.location.hostname.includes('admin.gradleap.org') || window.location.pathname.includes('admin.html');
    const adminBasename = isSubdomain ? '' : '/admin';

    return (
        <Suspense fallback={<AdminLoader />}>
            <Router basename={adminBasename}>
                <Routes>
                    {/* Public Admin Routes */}
                    <Route path="/login" element={<AdminLogin />} />

                    {/* Secure Admin Routes */}
                    <Route
                        path="/*"
                        element={
                            <AdminProtectedRoute>
                                <Layout>
                                    <Routes>
                                        <Route path="/" element={<Overview />} />
                                        <Route path="/tickets" element={<SupportTickets />} />
                                        <Route path="/ticket-categories" element={<TicketCategories />} />
                                        <Route path="/courses" element={<Courses />} />
                                        <Route path="/courses/:id" element={<CourseDetails />} />
                                        <Route path="/courses/quiz/:id/questions" element={<QuizQuestions />} />
                                        <Route path="/course-categories" element={<CourseCategories />} />
                                        <Route path="/books" element={<Books />} />
                                        <Route path="/book-categories" element={<BookCategories />} />
                                        <Route path="/students" element={<Students />} />
                                        <Route path="/instructors" element={<Instructors />} />
                                        <Route path="/quiz-attempts" element={<QuizAttempts />} />
                                        <Route path="/consultations" element={<Consultations />} />
                                        <Route path="/orders" element={<Orders />} />
                                        <Route path="/enrollments" element={<Enrollments />} />
                                        <Route path="/blogs" element={<Blogs />} />
                                        <Route path="/blog-categories" element={<BlogCategories />} />
                                        <Route path="/blog-comments" element={<BlogComments />} />
                                        <Route path="/promo-codes" element={<PromoCodes />} />
                                        <Route path="/overdue-installments" element={<OverdueInstallments />} />
                                        <Route path="/service-requests" element={<ServiceRequests />} />
                                        <Route path="/resources" element={<Resources />} />
                                        <Route path="/bundles" element={<Bundles />} />
                                    </Routes>
                                </Layout>
                            </AdminProtectedRoute>
                        }
                    />
                </Routes>
            </Router>
        </Suspense>
    );
}