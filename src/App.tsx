import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ROUTES } from '../src/routes/routes';
import { NotificationProvider } from '../src/components/NotificationContext';

// Layouts
import Navbar from '../src/components/navbar/Navbar';
import Footer from '../src/components/Footer';
import ProtectedRoute from '../src/components/ProtectedRoute';

// Pages
import Home from '../src/pages/Home';
import Login from '../src/pages/Login';
import Register from '../src/pages/Register';
import CoursesPage from '../src/pages/Courses';
import CourseDetail from '../src/pages/CourseDetail';
import EBooks from '../src/pages/E-books';
import EbookDetail from '../src/pages/EbookDetail';
import Consultation from '../src/pages/Consultation';
import Profile from '../src/pages/Dashboard/Profile';
import CVService from './pages/Career/CVService';
import CoverLetterService from './pages/Career/CoverLetterService';
import SOPService from './pages/Career/SOPService';
import VideoResumeService from './pages/Career/VideoResumeService';
import PortfolioService from './pages/Career/PortfolioService';
import DashboardLayout from './pages/Dashboard/DashboardLayout';
import CheckoutPage from './pages/CheckoutPage';
import CourseClasses from './pages/Classes/CourseClasses';
import DashboardHome from './pages/Dashboard/DashboardHome';
import JobPlacementsSection from './pages/JobPlacementsSection';
import StudyAbroadPage from './pages/StudyAbroadPage';
import VerifyOtp from './pages/VerifyOTP';
import UnderDevelopment from './pages/UnderDevelopment';

/* -------------------- */
/* Placeholder Component */
/* -------------------- */
const Placeholder = ({ title }: { title: string }) => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div
      className="text-center p-8 rounded-xl shadow-lg
                 bg-white dark:bg-slate-900
                 border border-slate-200 dark:border-slate-800"
    >
      <h1 className="text-2xl font-bold mb-2">
        {title}
      </h1>
      <p className="text-slate-600 dark:text-slate-400">
        This feature is under development.
      </p>
    </div>
  </div>
);

/* -------------------- */
/* Main Layout */
/* -------------------- */
const MainLayout: React.FC = () => {
  return (
    <div
      className="flex min-h-screen flex-col font-sans
                 bg-slate-50 dark:bg-slate-950
                 text-slate-900 dark:text-slate-100"
    >
      <Navbar />

      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

/* -------------------- */
/* App */
/* -------------------- */
const App: React.FC = () => {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Routes>
          {/* GROUP 1: Website Layout (With Navbar & Footer) */}
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path={ROUTES.JOBPLACEMENT} element={<JobPlacementsSection />} />
            <Route path={ROUTES.STUDY_ABROAD} element={<StudyAbroadPage />} />
            <Route path={ROUTES.LOGIN} element={<Login />} />
            <Route path={ROUTES.REGISTER} element={<Register title="Register" />} />
            <Route path={ROUTES.VERIFYOTP} element={<VerifyOtp title="Register" />} />
            <Route path={ROUTES.COURSES} element={<CoursesPage />} />
            <Route path={ROUTES.CHECKOUT} element={<CheckoutPage />} />
            <Route path={ROUTES.CONSULTANCY} element={<Consultation title="Free Consultation" />} />
            <Route path="/courses/recorded/:slug" element={<CourseDetail title="Course Details" />} />
            <Route path="/courses/live/:slug" element={<CourseDetail title="Live Course Detail" />} />
            <Route path={ROUTES.EBOOKS} element={<EBooks title="E-books" />} />
            <Route path={ROUTES.EbookDetail} element={<EbookDetail title="EbookDetail" />} />
            <Route path={ROUTES.CV_SERVICE} element={<CVService />} />
            <Route path={ROUTES.COVER_LETTER_SERVICE} element={<CoverLetterService />} />
            <Route path={ROUTES.SOP_SERVICE} element={<SOPService />} />
            <Route path={ROUTES.VIDEO_RESUME_SERVICE} element={<VideoResumeService />} />
            <Route path={ROUTES.PORTFOLIO_SERVICE} element={<PortfolioService />} />
          </Route>

          {/* GROUP 2: Dashboard Layout (No Navbar/Footer + Protected) */}
          <Route element={<ProtectedRoute />}>
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<DashboardLayout />}>
                  <Route index element={<DashboardHome />} />
                  <Route path="profile" element={<Profile />} />
                  <Route
                    path="courses/recorded/:slug"
                    element={<CourseClasses title="Course Classes" />}
                  />
                  <Route
                    path="courses/live-courses/:slug"
                    element={<CourseClasses title="Course Classes"/>}
                  />
              </Route>
            </Route>
          </Route>
        </Routes>
      </NotificationProvider>
    </AuthProvider>
  );
};

export default App;
