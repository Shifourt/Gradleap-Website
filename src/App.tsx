import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { ROUTES } from '../src/routes/routes';

// Layouts
import Navbar from '../src/components/navbar/Navbar';
import Footer from '../src/components/Footer';
import ProtectedRoute from '../src/components/ProtectedRoute';

// Pages
import Home from '../src/pages/Home';
import Login from '../src/pages/Login';
import Register from '../src/pages/Register';
import Courses from '../src/pages/Courses';
import LiveCourseDetail from '../src/pages/LiveCourseDetail';
import CourseDetail from '../src/pages/CourseDetail';
import EBooks from '../src/pages/E-books';
import EbookDetail from '../src/pages/EbookDetail';
import Consultation from '../src/pages/Consultation';
import LiveCourses from '../src/pages/LiveCourses';
import Profile from '../src/pages/Dashboard/Profile';
import CVService from './pages/Career/CVService';
import CoverLetterService from './pages/Career/CoverLetterService';
import SOPService from './pages/Career/SOPService';
import VideoResumeService from './pages/Career/VideoResumeService';
import PortfolioService from './pages/Career/PortfolioService';
import DashboardHome from './pages/Dashboard/DashboardHome';
import MyCourses from './pages/Dashboard/MyCourses';
import CheckoutPage from './pages/CheckoutPage';
import CourseClasses from './pages/Classes/CourseClasses';
import LiveCourseClasses from './pages/Classes/LiveCourseClasses';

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
        <Routes>
          <Route element={<MainLayout />}>
            {/* Public Routes */}
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route path={ROUTES.LOGIN} element={<Login />} />
            <Route path={ROUTES.REGISTER} element={<Register title="Register" />} />
            <Route path={ROUTES.COURSES} element={<Courses />} />
            <Route path={ROUTES.CHECKOUT} element={<CheckoutPage />} />
            <Route
              path={ROUTES.LIVE_COURSES}
              element={<LiveCourses title="Live Courses" />}
            />
            <Route
              path={ROUTES.CONSULTANCY}
              element={<Consultation title="Free Consultation" />}
            />
            <Route
              path="/courses/recorded/:slug"
              element={<CourseDetail title="Course Details" />}
            />
            <Route
              path="/courses/live-courses/:slug"
              element={<LiveCourseDetail title="Live Course Detail" />}
            />
            <Route
              path={ROUTES.EBOOKS}
              element={<EBooks title="E-books" />}
            />
            <Route
              path={ROUTES.EbookDetail}
              element={<EbookDetail title="EbookDetail" />}
            />
            <Route path={ROUTES.CV_SERVICE} element={<CVService />} />
            <Route path={ROUTES.COVER_LETTER_SERVICE} element={<CoverLetterService />} />
            <Route path={ROUTES.SOP_SERVICE} element={<SOPService />} />
            <Route path={ROUTES.VIDEO_RESUME_SERVICE} element={<VideoResumeService />} />
            <Route path={ROUTES.PORTFOLIO_SERVICE} element={<PortfolioService />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path={ROUTES.DASHBOARD} element={<DashboardHome />} />
              <Route path={ROUTES.MYCOURSES} element={<MyCourses />} />
              <Route path={ROUTES.PROFILE} element={<Profile />} />
              <Route
                path={ROUTES.MY_COURSES}
                element={<Placeholder title="My Courses" />}
              />
              <Route
                path="/dashboard/courses/recorded/:slug"
                element={<CourseClasses title="Course Classes" />}
              />
              <Route
                path="/dashboard/courses/live-courses/:slug"
                element={<LiveCourseClasses />}
              />
            </Route>
          </Route>
        </Routes>
    </AuthProvider>
  );
};

export default App;
