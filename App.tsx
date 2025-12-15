import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ROUTES } from './utils/constants';

// Layouts
import Navbar from './components/navbar/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Courses from './pages/Courses';
import EBooks from './pages/E-books';
import Consultation from './pages/Consultation';
import LiveCourses from './pages/LiveCourses';
import Profile from './pages/Dashboard/Profile';

// Placeholder Pages for un-generated files to prevent build errors
const Placeholder = ({ title }: { title: string }) => (
  <div className="min-h-screen pt-20 flex items-center justify-center bg-gray-50">
    <div className="text-center p-8 bg-white rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{title}</h1>
        <p className="text-gray-500">This feature is under development.</p>
    </div>
  </div>
);

const MainLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-900">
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
              <Route path={ROUTES.DASHBOARD} element={<Profile />} /> {/* Default to profile for now */}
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