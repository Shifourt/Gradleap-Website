import React, { Suspense, lazy, useState, useEffect } from 'react';
import { Routes, Route, Outlet, useLocation } from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar';
import { AuthProvider } from './context/AuthContext';
import { ROUTES } from '../src/routes/routes';
import { NotificationProvider } from '../src/components/NotificationContext';
import { LazyMotion, domMax } from "framer-motion";

// Layouts & Components (Keep these static as they are small and used everywhere)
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

// Lazy Load Pages (Code Splitting)
const Home = lazy(() => import('../src/pages/Main/Home'));
const Login = lazy(() => import('../src/pages/Auth/Login'));
const Register = lazy(() => import('../src/pages/Auth/Register'));
const CoursesPage = lazy(() => import('../src/pages/Courses/Courses'));
const CourseDetail = lazy(() => import('../src/pages/Courses/courseDetail/CourseDetail'));
const Books = lazy(() => import('../src/pages/Books/books'));
const BookDetail = lazy(() => import('../src/pages/Books/BookDetail'));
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
const NotFound = lazy(() => import('./pages/Main/NotFound'));

// Admin Dashboard
const AdminApp = lazy(() => import('./AdminApp'));

// Blog Pages
const BlogIndex = lazy(() => import('./pages/blog/BlogIndex'));
const BlogDetail = lazy(() => import('./pages/blog/BlogDetail'));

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
      {/* Add the Mobile Search Component here */}
      <MobileSearchFAB />
      <Footer />
    </div>
  );
};

/* -------------------- */
/* App Component */
/* -------------------- */
const App: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const location = useLocation();

  // Trigger loading bar on route change
  useEffect(() => {
    // ⚡️ Global Background Prefetching
    // This pre-downloads critical chunks in the background while user is idle
    const prefetchGlobals = async () => {
      import('./pages/Main/Home');
      import('./pages/Courses/Courses');
      import('./pages/Books/books');
      import('./components/navbar/CourseMegaMenu');
    };
    
    prefetchGlobals();
    
    setProgress(40);
    const timer = setTimeout(() => setProgress(100), 200);
    return () => clearTimeout(timer);
  }, [location]);

  return (
    <AuthProvider>
      <NotificationProvider>
        <LazyMotion features={domMax} strict>
          {/* Top Loading Bar for UX feedback */}
          <LoadingBar
            color="#3B82F6" // Change this to your primary brand color
            progress={progress}
            onLoaderFinished={() => setProgress(0)}
            height={3}
          />

          {/* Suspense handles the loading state while lazy components are fetched */}
          <Suspense fallback={null}>
            <Routes>
              {/* GROUP 1: Website Layout */}
              <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path={ROUTES.JOBPLACEMENT} element={<JobPlacementsSection />} />
                <Route path={ROUTES.STUDY_ABROAD} element={<StudyAbroadPage />} />
                <Route path={ROUTES.LOGIN} element={<Login />} />
                <Route path={ROUTES.REGISTER} element={<Register />} />
                <Route path={ROUTES.VERIFYOTP} element={<VerifyOtp />} />
                <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
                <Route path={ROUTES.RESET_PASSWORD} element={<ResetPassword />} />
                <Route path={ROUTES.COURSES} element={<CoursesPage />} />
                <Route path={ROUTES.CHECKOUT} element={<CheckoutPage />} />
                <Route path={ROUTES.CONSULTANCY} element={<Consultation />} />
                <Route path={ROUTES.CORPORATE_TRAINING} element={<CorporateTraining />} />
                <Route path="/courses/recorded/:slug" element={<CourseDetail />} />
                <Route path="/courses/live/:slug" element={<CourseDetail />} />
                <Route path={ROUTES.EBOOKS} element={<Books />} />
                <Route path={ROUTES.EbookDetail} element={<BookDetail />} />
                <Route path={ROUTES.RESEARCH} element={<ResearchPage />} />
                <Route path={ROUTES.SERVICE_DYNAMIC} element={<ServiceDetail />} />
                <Route path={ROUTES.SERVICES} element={<Services />} />
                <Route path={ROUTES.FAQ} element={<FAQ />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/Refund-Policy" element={<RefundPolicy />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/order-verify" element={<PaymentVerification />} />
                <Route path="/loading" element={<LoadingPage />} />
                <Route path={ROUTES.BLOG} element={<BlogIndex />} />
                <Route path={ROUTES.BLOG_DETAIL} element={<BlogDetail />} />
                <Route path="*" element={<NotFound />} />
              </Route>

              {/* GROUP 2: Dashboard Layout */}
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<DashboardLayout />}>
                  <Route index element={<DashboardHome />} />
                  <Route path="profile" element={<Profile />} />

                  {/* 1. The List of All Courses */}
                  <Route path="courses" element={<MyCourses />} />
                  {/* The ":slug" part tells React to capture the course name from the URL */}
                  <Route path="courses/:slug" element={<CourseClasses />} />
                  <Route path="/dashboard/live-recordings/:courseSlug/:batchId" element={<LiveRecordingClasses />} />

                  <Route path="library" element={<MyLibrary />} />
                  <Route path="installments" element={<Installments />} />
                  <Route path="/dashboard/support" element={<SupportDashboard />} />
                  <Route path="/dashboard/support/:id" element={<TicketChat />} />
                </Route>
              </Route>

            </Routes>
          </Suspense>
        </LazyMotion>
      </NotificationProvider>
    </AuthProvider>
  );
};

export default App;