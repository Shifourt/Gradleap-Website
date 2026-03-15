import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './adminComponents/Layout';
import { AdminProtectedRoute } from './adminComponents/AdminProtectedRoute';
import { Overview } from './adminPages/Overview';
import { SupportTickets } from './adminPages/SupportTickets';
import { Courses } from './adminPages/Courses';
import { Books } from './adminPages/Books';
import { Students } from './adminPages/Students';
import { Instructors } from './adminPages/Instructors';
import { QuizAttempts } from './adminPages/QuizAttempts';
import { Consultations } from './adminPages/Consultations';
import { Orders } from './adminPages/Orders';
import { CourseCategories } from './adminPages/CourseCategories';
import { BookCategories } from './adminPages/BookCategories';
import { TicketCategories } from './adminPages/TicketCategories';
import { Enrollments } from './adminPages/Enrollments';
import { AdminLogin } from './adminPages/AdminLogin';
import { CourseDetails } from './adminPages/CourseDetails';
import { QuizQuestions } from './adminPages/QuizQuestions';

/* -------------------- */
/* Admin App Component  */
export default function AdminApp() {
    return (
        <Router basename="/admin">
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
                                </Routes>
                            </Layout>
                        </AdminProtectedRoute>
                    }
                />
            </Routes>
        </Router>
    );
}