import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { ROUTES } from '../src/utils/constants';

// Layouts
import Navbar from '../src/components/navbar/Navbar';
import Footer from '../src/components/Footer';
import ProtectedRoute from '../src/components/ProtectedRoute';

// Pages
import Home from '../src/pages/Home';
import Login from '../src/pages/Login';
import Register from '../src/pages/Register';
import Courses from '../src/pages/Courses';
import EBooks from '../src/pages/E-books';
import Consultation from '../src/pages/Consultation';
import LiveCourses from '../src/pages/LiveCourses';
import Profile from '../src/pages/Dashboard/Profile';

// Placeholder Pages (dark-mode ready)
const Placeholder = ({ title }: { title: string }) => (
  <div className="min-h-screen pt-20 flex items-center justify-center bg-light dark:bg-dark">
    <div className="text-center p-8 bg-white dark:bg-slate-900 rounded-xl shadow-lg dark:shadow-black/40">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-2">
        {title}
      </h1>
      <p className="text-gray-500 dark:text-slate-400">
        This feature is under development.
      </p>
    </div>
  </div>
);

const MainLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-light dark:bg-dark text-gray-900 dark:text-slate-200">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route element={<MainLayout />}>
            {/* Public Routes */}
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route path={ROUTES.LOGIN} element={<Login />} />
            <Route path={ROUTES.REGISTER} element={<Register title="Register" />} />
            <Route path={ROUTES.COURSES} element={<Courses />} />
            <Route path={ROUTES.LIVE_COURSES} element={<LiveCourses title="Live Courses" />} />
            <Route path={ROUTES.CAREER_SUPPORT} element={<Placeholder title="Career Support" />} />
            <Route path={ROUTES.CONSULTANCY} element={<Consultation title="Free Consultation" />} />
            <Route path="/courses/:id" element={<Placeholder title="Course Details" />} />
            <Route path={ROUTES.EBOOKS} element={<EBooks title="E-books" />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path={ROUTES.DASHBOARD} element={<Profile />} />
              <Route path={ROUTES.PROFILE} element={<Profile />} />
              <Route path={ROUTES.MY_COURSES} element={<Placeholder title="My Courses" />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
