import React, { Suspense, lazy, useState, useEffect } from 'react';

// 🛡️ Declare Meta Pixel fbq globally for TypeScript
declare global {
  interface Window {
    fbq: any;
  }
}

import { Routes, Route, Outlet, useLocation } from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ROUTES } from '../src/routes/routes';
import { NotificationProvider } from '../src/components/NotificationContext';
import { LazyMotion, domMax } from "framer-motion";
import { fbEvent } from './utils/pixel';

import { useCartStore } from './store/useCartStore';

// Layouts & Components
import Navbar from '../src/components/navbar/Navbar';
import Footer from '../src/components/Footer';
import ProtectedRoute from '../src/components/ProtectedRoute';
import LoadingPage from './pages/Main/LoadingPage';
import MobileSearchFAB from './components/search/MobileSearchFAB';
// Lazy Load Pages (Code Splitting)
const MyLibrary = lazy(() => import('./pages/Dashboard/MyLibrary'));
const MyCourses = lazy(() => import('./pages/Dashboard/MyCourses'));
const LiveRecordingClasses = lazy(() => import('./pages/PersonalContent/LiveRecordingClasses'));
const TicketChat = lazy(() => import('./pages/Support/TicketChat'));
const SupportDashboard = lazy(() => import('./pages/Support/SupportDashboard'));
const Installments = lazy(() => import('./pages/Dashboard/Installments'));
const Settings = lazy(() => import('./pages/Dashboard/Settings'));
const InstructorBatches = lazy(() => import('./pages/Dashboard/Instructor/InstructorBatches'));
const StudentManagement = lazy(() => import('./pages/Dashboard/Instructor/StudentManagement'));
const BatchContentManager = lazy(() => import('./pages/Dashboard/Instructor/BatchContentManager').then(m => ({ default: m.BatchContentManager })));
const QuizQuestions = lazy(() => import('./adminPages/QuizQuestions').then(m => ({ default: m.QuizQuestions })));

// Lazy Load Pages (Code Splitting)
const Home = lazy(() => import('../src/pages/Main/Home'));
const Login = lazy(() => import('../src/pages/Auth/Login'));
const Register = lazy(() => import('../src/pages/Auth/Register'));
const CourseDetail = lazy(() => import('../src/pages/Courses/courseDetail/CourseDetail'));
const BookDetail = lazy(() => import('../src/pages/Books/BookDetail'));
const BundleDetail = lazy(() => import('../src/pages/Bundles/BundleDetail'));
const Shop = lazy(() => import('./pages/Main/Shop'));
const Consultation = lazy(() => import('../src/pages/Services/Consultation'));
const Profile = lazy(() => import('../src/pages/Dashboard/Profile'));
const DashboardLayout = lazy(() => import('./pages/Dashboard/DashboardLayout'));
const CheckoutPage = lazy(() => import('./pages/Checkout/CheckoutPage'));
const CourseClasses = lazy(() => import('./pages/PersonalContent/CourseClasses'));
const DashboardHome = lazy(() => import('./pages/Dashboard/DashboardHome'));
const JobPlacementsSection = lazy(() => import('./pages/Services/JobPlacementsSection'));
const StudyAbroadPage = lazy(() => import('./pages/Services/StudyAbroadPage'));
const VerifyOtp = lazy(() => import('./pages/Auth/VerifyOTP'));
const ForgotPassword = lazy(() => import('./pages/Auth/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/Auth/ResetPassword'));
const ServiceDetail = lazy(() => import('./pages/Career/ServiceTemplate'));
const ResearchPage = lazy(() => import('./pages/Career/ResearchPage'));
const Services = lazy(() => import('./pages/Career/Services'));
const FAQ = lazy(() => import('./pages/Main/FAQ'));
const AboutUs = lazy(() => import('./pages/Main/AboutUs'));
const TermsPage = lazy(() => import('./pages/Legal/TermsAndConditions'));
const CorporateTraining = lazy(() => import('./pages/Career/CorporateTraining'));
const RefundPolicy = lazy(() => import('./pages/Legal/RefundPolicy'));
const PrivacyPolicy = lazy(() => import('./pages/Legal/PrivacyPolicy'));
const PaymentVerification = lazy(() => import('./pages/Checkout/PaymentVerification'));
const InstallmentVerification = lazy(() => import('./pages/Dashboard/InstallmentVerification'));
const NotFound = lazy(() => import('./pages/Main/NotFound'));

import UnderDevelopment from './pages/Main/UnderDevelopment';

// Admin Dashboard is now handled via admin.html / admin-main.tsx

// Blog Pages
const BlogIndex = lazy(() => import('./pages/blog/BlogIndex'));
const BlogDetail = lazy(() => import('./pages/blog/BlogDetail'));

import CookieConsent from './components/common/CookieConsent';

/* -------------------- */
/* Main Layout */
/* -------------------- */
const MainLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <CookieConsent />
      {/* Add the Mobile Search Component here */}
      <MobileSearchFAB />
      <Footer />
    </div>
  );
};

/* -------------------- */
/* App Component */
/* -------------------- */
// 🚀 MAINTENANCE TOGGLE (Switch to true to lock the site)
const IS_MAINTENANCE = false;

const MaintenanceMode: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();

  // Roles that are allowed to bypass maintenance
  const allowedRoles = ['SUPERADMIN', 'STAFF', 'INSTRUCTOR'];
  const isPrivileged = user && allowedRoles.includes(user.role?.toUpperCase() || '');

  // Special case: we must allow the /login route if it exists, or the login action itself.
  // But we want to handle login INSIDE the UnderDevelopment page as per user request.

  if (loading) return null;

  // Bypass if maintenance is OFF
  if (!IS_MAINTENANCE) {
    return <>{children}</>;
  }

  if (isAuthenticated && isPrivileged) {
    return <>{children}</>;
  }

  return <UnderDevelopment />;
};

const App: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const location = useLocation();
  const fetchBundles = useCartStore((state) => state.fetchBundles);

  useEffect(() => {
    // 🏹 INITIALIZE BUNDLE RULES (For Guest Discounts)
    fetchBundles();

    // ⚡️ Meta Pixel PageView Tracking
    fbEvent('PageView');

    setProgress(40);
    const timer = setTimeout(() => setProgress(100), 200);
    return () => clearTimeout(timer);
  }, [location, fetchBundles]);

  return (
    <AuthProvider>
      <NotificationProvider>
        <LazyMotion features={domMax} strict>
          <LoadingBar color="#3B82F6" progress={progress} onLoaderFinished={() => setProgress(0)} height={3} />
          <Suspense fallback={null}>
            <Routes>
              {/* Wrapping EVERYTHING in a single route that checks maintenance */}
              <Route path="*" element={<MaintenanceMode>
                <Routes>
                  {/* Main Site Layout */}
                  <Route path="/" element={<MainLayout />}>
                    <Route index element={<Home />} />
                    <Route path={ROUTES.JOBPLACEMENT} element={<JobPlacementsSection />} />
                    <Route path={ROUTES.STUDY_ABROAD} element={<StudyAbroadPage />} />
                    <Route path={ROUTES.LOGIN} element={<Login />} />
                    <Route path={ROUTES.REGISTER} element={<Register />} />
                    <Route path={ROUTES.VERIFYOTP} element={<VerifyOtp />} />
                    <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
                    <Route path={ROUTES.RESET_PASSWORD} element={<ResetPassword />} />
                    <Route path={ROUTES.SHOP} element={<Shop />} />
                    <Route path={ROUTES.COURSES} element={<Shop />} />
                    <Route path={ROUTES.EBOOKS} element={<Shop />} />
                    <Route path={ROUTES.CHECKOUT} element={<CheckoutPage />} />
                    <Route path="/courses/recorded/:slug" element={<CourseDetail />} />
                    <Route path="/courses/live/:slug" element={<CourseDetail />} />
                    <Route path={ROUTES.EbookDetail} element={<BookDetail />} />
                    <Route path={ROUTES.BUNDLE_DETAIL} element={<BundleDetail />} />
                    <Route path={ROUTES.RESEARCH} element={<ResearchPage />} />
                    <Route path={ROUTES.SERVICE_DYNAMIC} element={<ServiceDetail />} />
                    <Route path={ROUTES.SERVICES} element={<Services />} />
                    <Route path={ROUTES.FAQ} element={<FAQ />} />
                    <Route path="/terms" element={<TermsPage />} />
                    <Route path="/about" element={<AboutUs />} />
                    <Route path="/Refund-Policy" element={<RefundPolicy />} />
                    <Route path="/privacy" element={<PrivacyPolicy />} />
                    <Route path="/order-verify" element={<PaymentVerification />} />
                    <Route path="/installment-verify" element={<InstallmentVerification />} />
                    <Route path="/loading" element={<LoadingPage />} />
                    <Route path={ROUTES.BLOG} element={<BlogIndex />} />
                    <Route path={ROUTES.BLOG_DETAIL} element={<BlogDetail />} />
                    <Route path={ROUTES.CONSULTANCY} element={<Consultation />} />
                    <Route path={ROUTES.CORPORATE_TRAINING} element={<CorporateTraining />} />
                    <Route path="*" element={<NotFound />} />
                  </Route>

                  {/* Student Dashboard */}
                  <Route element={<ProtectedRoute />}>
                    <Route path="/dashboard" element={<DashboardLayout />}>
                      <Route index element={<DashboardHome />} />
                      <Route path="profile" element={<Profile />} />
                      <Route path="courses" element={<MyCourses />} />
                      <Route path="courses/:slug" element={<CourseClasses />} />
                      <Route path="/dashboard/live-recordings/:courseSlug/:batchId" element={<LiveRecordingClasses />} />
                      <Route path="library" element={<MyLibrary />} />
                      <Route path="installments" element={<Installments />} />
                      <Route path="settings" element={<Settings />} />
                      <Route path="/dashboard/support" element={<SupportDashboard />} />
                      <Route path="/dashboard/support/:id" element={<TicketChat />} />

                      {/* Instructor Specific */}
                      <Route path="teaching/batches" element={<InstructorBatches />} />
                      <Route path="teaching/batches/:batchId/content" element={<BatchContentManager />} />
                      <Route path="teaching/students" element={<StudentManagement />} />
                      <Route path="teaching/quiz/:id/questions" element={<QuizQuestions />} />
                    </Route>
                  </Route>
                </Routes>
              </MaintenanceMode>} />
            </Routes>
          </Suspense>
        </LazyMotion>
      </NotificationProvider>
    </AuthProvider>
  );
};

export default App;