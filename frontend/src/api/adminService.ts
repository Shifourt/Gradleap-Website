import api from './axios';
import {
    Course,
    SupportTicket,
    Transaction,
    Book,
    Student,
    Instructor,
    Order,
    Consultation,
    CourseCategory,
    BookCategory,
    TicketCategory,
    QuizAttempt,
    Enrollment,
    Module,
    Lesson,
    Batch,
    LiveSession,
    QuizQuestion,
    BlogCategory,
    BlogPost,
    BlogComment,
    Coupon,
    AdminInstallmentSchedule,
    ServiceRequest
} from '../utils/adminTypes';

// Prefix for all admin endpoints
const ADMIN_BASE = '/admin';

// --- Dashboard Overview ---
export const getAdminStats = async () => {
    const response = await api.get(`${ADMIN_BASE}/stats/`);
    return response.data;
};

export const getRecentTransactions = async (): Promise<Transaction[]> => {
    const response = await api.get(`${ADMIN_BASE}/transactions/recent/`);
    return response.data;
};

export const getAdminEnrollmentFeed = async () => {
    const response = await api.get(`${ADMIN_BASE}/dashboard/enrollment-feed/`);
    return response.data;
};

// --- Courses ---
export const getAdminCourses = async (): Promise<Course[]> => {
    const response = await api.get(`${ADMIN_BASE}/courses/`, {
        params: { _t: new Date().getTime() }
    });
    return response.data;
};

export const createAdminCourse = async (courseData: any): Promise<Course> => {
    const isFormData = courseData instanceof FormData;
    const response = await api.post(`${ADMIN_BASE}/courses/`, courseData, {
        headers: isFormData ? { 'Content-Type': undefined } : {}
    });
    return response.data;
};

export const updateAdminCourse = async (id: string, courseData: any): Promise<Course> => {
    const isFormData = courseData instanceof FormData;
    const response = await api.put(`${ADMIN_BASE}/courses/${id}/`, courseData, {
        headers: isFormData ? { 'Content-Type': undefined } : {}
    });
    return response.data;
};

export const deleteAdminCourse = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/courses/${id}/`);
};

// --- Support Tickets ---
export const getAdminTickets = async (): Promise<SupportTicket[]> => {
    const response = await api.get(`${ADMIN_BASE}/tickets/`);
    return response.data;
};

export const updateAdminTicketStatus = async (id: string, status: string): Promise<SupportTicket> => {
    const response = await api.patch(`${ADMIN_BASE}/tickets/${id}/`, { status });
    return response.data;
};

export const getAdminTicketDetail = async (id: string): Promise<SupportTicket> => {
    const response = await api.get(`${ADMIN_BASE}/tickets/${id}/`);
    return response.data;
};

export const replyToAdminTicket = async (id: string, replyData: FormData): Promise<void> => {
    await api.post(`${ADMIN_BASE}/tickets/${id}/reply/`, replyData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
};

// --- Books ---
export const getAdminBooks = async (): Promise<Book[]> => {
    const response = await api.get(`${ADMIN_BASE}/books/`);
    return response.data;
};

export const createAdminBook = async (bookData: any): Promise<Book> => {
    const isFormData = bookData instanceof FormData;
    const response = await api.post(`${ADMIN_BASE}/books/`, bookData, {
        headers: isFormData ? { 'Content-Type': undefined } : {}
    });
    return response.data;
};

export const updateAdminBook = async (id: string, bookData: any): Promise<Book> => {
    const isFormData = bookData instanceof FormData;
    const response = await api.put(`${ADMIN_BASE}/books/${id}/`, bookData, {
        headers: isFormData ? { 'Content-Type': undefined } : {}
    });
    return response.data;
};

export const deleteAdminBook = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/books/${id}/`);
};

// --- Students ---
export const getAdminStudents = async (): Promise<Student[]> => {
    const response = await api.get(`${ADMIN_BASE}/students/`);
    return response.data;
};

export const createAdminStudent = async (studentData: Partial<Student>): Promise<Student> => {
    const response = await api.post(`${ADMIN_BASE}/students/`, studentData);
    return response.data;
};

export const updateAdminStudent = async (id: string, studentData: Partial<Student>): Promise<Student> => {
    const response = await api.put(`${ADMIN_BASE}/students/${id}/`, studentData);
    return response.data;
};

export const deleteAdminStudent = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/students/${id}/`);
};

// --- Instructors ---
export const getAdminInstructors = async (): Promise<Instructor[]> => {
    // We fetch from the 'users' based view to see the actual user accounts
    const response = await api.get(`${ADMIN_BASE}/users/instructors/`);
    return response.data;
};

export const createAdminInstructorAccount = async (instructorData: any): Promise<Instructor> => {
    // Dedicated endpoint for auto-creating User + Profile + Catalog record
    const response = await api.post(`${ADMIN_BASE}/users/instructors/`, instructorData);
    return response.data;
};

export const updateAdminInstructor = async (id: string, instructorData: any): Promise<Instructor> => {
    const isFormData = instructorData instanceof FormData;
    const response = await api.put(`${ADMIN_BASE}/catalog/instructors/${id}/`, instructorData, {
        headers: isFormData ? { 'Content-Type': undefined } : {}
    });
    return response.data;
};

export const deleteAdminInstructor = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/catalog/instructors/${id}/`);
};

// --- Orders ---
export const getAdminOrders = async (): Promise<Order[]> => {
    const response = await api.get(`${ADMIN_BASE}/orders/`);
    return response.data;
};

export const updateAdminOrder = async (id: string, orderData: Partial<Order>): Promise<Order> => {
    const response = await api.put(`${ADMIN_BASE}/orders/${id}/`, orderData);
    return response.data;
};

export const deleteAdminOrder = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/orders/${id}/`);
};

// --- Consultations ---
export const getAdminConsultations = async (): Promise<Consultation[]> => {
    const response = await api.get(`${ADMIN_BASE}/consultations/`);
    return response.data;
};

export const updateAdminConsultation = async (id: string, consultationData: Partial<Consultation>): Promise<Consultation> => {
    const response = await api.put(`${ADMIN_BASE}/consultations/${id}/`, consultationData);
    return response.data;
};

export const deleteAdminConsultation = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/consultations/${id}/`);
};

// --- Course Categories ---
export const getAdminCourseCategories = async (): Promise<CourseCategory[]> => {
    const response = await api.get(`${ADMIN_BASE}/course-categories/`);
    return response.data;
};

export const createAdminCourseCategory = async (categoryData: Partial<CourseCategory>): Promise<CourseCategory> => {
    const response = await api.post(`${ADMIN_BASE}/course-categories/`, categoryData);
    return response.data;
};

export const updateAdminCourseCategory = async (id: string, categoryData: Partial<CourseCategory>): Promise<CourseCategory> => {
    const response = await api.put(`${ADMIN_BASE}/course-categories/${id}/`, categoryData);
    return response.data;
};

export const deleteAdminCourseCategory = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/course-categories/${id}/`);
};

// --- Book Categories ---
export const getAdminBookCategories = async (): Promise<BookCategory[]> => {
    const response = await api.get(`${ADMIN_BASE}/book-categories/`);
    return response.data;
};

export const createAdminBookCategory = async (categoryData: Partial<BookCategory>): Promise<BookCategory> => {
    const response = await api.post(`${ADMIN_BASE}/book-categories/`, categoryData);
    return response.data;
};

export const updateAdminBookCategory = async (id: string, categoryData: Partial<BookCategory>): Promise<BookCategory> => {
    const response = await api.put(`${ADMIN_BASE}/book-categories/${id}/`, categoryData);
    return response.data;
};

export const deleteAdminBookCategory = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/book-categories/${id}/`);
};

// --- Ticket Categories ---
export const getAdminTicketCategories = async (): Promise<TicketCategory[]> => {
    const response = await api.get(`${ADMIN_BASE}/ticket-categories/`);
    return response.data;
};

export const createAdminTicketCategory = async (categoryData: Partial<TicketCategory>): Promise<TicketCategory> => {
    const response = await api.post(`${ADMIN_BASE}/ticket-categories/`, categoryData);
    return response.data;
};

export const updateAdminTicketCategory = async (id: string, categoryData: Partial<TicketCategory>): Promise<TicketCategory> => {
    const response = await api.put(`${ADMIN_BASE}/ticket-categories/${id}/`, categoryData);
    return response.data;
};

export const deleteAdminTicketCategory = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/ticket-categories/${id}/`);
};

// --- Quiz Attempts ---
export const getAdminQuizAttempts = async (): Promise<QuizAttempt[]> => {
    const response = await api.get(`${ADMIN_BASE}/quiz-attempts/`);
    return response.data;
};

export const getAdminQuizAttemptDetail = async (id: string): Promise<QuizAttempt> => {
    const response = await api.get(`${ADMIN_BASE}/quiz-attempts/${id}/`);
    return response.data;
};

export const deleteAdminQuizAttempt = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/quiz-attempts/${id}/`);
};

// --- Enrollments ---
export const getAdminEnrollments = async (): Promise<Enrollment[]> => {
    const response = await api.get(`${ADMIN_BASE}/enrollments/`);
    return response.data;
};

export const createAdminEnrollment = async (enrollmentData: Partial<Enrollment>): Promise<Enrollment> => {
    const response = await api.post(`${ADMIN_BASE}/enrollments/`, enrollmentData);
    return response.data;
};

export const updateAdminEnrollment = async (id: string, enrollmentData: Partial<Enrollment>): Promise<Enrollment> => {
    const response = await api.put(`${ADMIN_BASE}/enrollments/${id}/`, enrollmentData);
    return response.data;
};

export const toggleAdminEnrollmentRestriction = async (id: string): Promise<any> => {
    const response = await api.post(`${ADMIN_BASE}/enrollments/${id}/toggle-restriction/`);
    return response.data;
};

// --- Course Details (Curriculum & Batches) ---
export const getAdminCourseDetails = async (id: string): Promise<Course & { modules: Module[], batches: Batch[] }> => {
    const response = await api.get(`${ADMIN_BASE}/courses/${id}/`);
    return response.data;
};

export const createAdminModule = async (courseId: string, moduleData: any): Promise<Module> => {
    const isFormData = moduleData instanceof FormData;
    const response = await api.post(`${ADMIN_BASE}/courses/${courseId}/modules/`, moduleData, {
        headers: isFormData ? { 'Content-Type': undefined } : {}
    });
    return response.data;
};

export const updateAdminModule = async (moduleId: string, moduleData: any): Promise<Module> => {
    const response = await api.put(`${ADMIN_BASE}/modules/${moduleId}/`, moduleData);
    return response.data;
};

export const deleteAdminModule = async (moduleId: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/modules/${moduleId}/`);
};

export const createAdminLesson = async (moduleId: string, lessonData: any): Promise<Lesson> => {
    const isFormData = lessonData instanceof FormData;
    const response = await api.post(`${ADMIN_BASE}/modules/${moduleId}/lessons/`, lessonData, {
        headers: isFormData ? { 'Content-Type': undefined } : {}
    });
    return response.data;
};

export const updateAdminLesson = async (lessonId: string, lessonData: any): Promise<Lesson> => {
    const isFormData = lessonData instanceof FormData;
    const response = await api.put(`${ADMIN_BASE}/lessons/${lessonId}/`, lessonData, {
        headers: isFormData ? { 'Content-Type': undefined } : {}
    });
    return response.data;
};

export const deleteAdminLesson = async (lessonId: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/lessons/${lessonId}/`);
};

export const createAdminBatch = async (courseId: string, batchData: any): Promise<Batch> => {
    const isFormData = batchData instanceof FormData;
    const response = await api.post(`${ADMIN_BASE}/courses/${courseId}/batches/`, batchData, {
        headers: isFormData ? { 'Content-Type': undefined } : {}
    });
    return response.data;
};

export const updateAdminBatch = async (batchId: string, batchData: any): Promise<Batch> => {
    const response = await api.put(`${ADMIN_BASE}/batches/${batchId}/`, batchData);
    return response.data;
};

export const getAdminBatches = async (): Promise<Batch[]> => {
    const response = await api.get(`${ADMIN_BASE}/batches/`);
    return response.data;
};

export const deleteAdminBatch = async (batchId: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/batches/${batchId}/`);
};

// --- Live Sessions ---
export const createAdminLiveSession = async (batchId: string, sessionData: any): Promise<LiveSession> => {
    const response = await api.post(`${ADMIN_BASE}/batches/${batchId}/sessions/`, sessionData);
    return response.data;
};

export const updateAdminLiveSession = async (sessionId: string, sessionData: any): Promise<LiveSession> => {
    const response = await api.put(`${ADMIN_BASE}/sessions/${sessionId}/`, sessionData);
    return response.data;
};

export const deleteAdminLiveSession = async (sessionId: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/sessions/${sessionId}/`);
};

export const deleteAdminEnrollment = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/enrollments/${id}/`);
};

// --- Quiz Questions ---
export const getAdminQuizQuestions = async (lessonId: string): Promise<QuizQuestion[]> => {
    const response = await api.get(`${ADMIN_BASE}/quiz-questions/`, { 
        params: { 
            lesson_id: lessonId,
            _t: new Date().getTime() // Cache busting
        } 
    });
    return response.data;
};

export const createAdminQuizQuestion = async (questionData: any): Promise<QuizQuestion> => {
    const isFormData = questionData instanceof FormData;
    const response = await api.post(`${ADMIN_BASE}/quiz-questions/`, questionData, {
        headers: isFormData ? { 'Content-Type': undefined } : {}
    });
    return response.data;
};

export const updateAdminQuizQuestion = async (id: string, questionData: any): Promise<QuizQuestion> => {
    const isFormData = questionData instanceof FormData;
    const response = await api.put(`${ADMIN_BASE}/quiz-questions/${id}/`, questionData, {
        headers: isFormData ? { 'Content-Type': undefined } : {}
    });
    return response.data;
};

export const deleteAdminQuizQuestion = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/quiz-questions/${id}/`);
};

// --- Blog Categories ---
export const getAdminBlogCategories = async (): Promise<BlogCategory[]> => {
    const response = await api.get(`${ADMIN_BASE}/blog-categories/`);
    return response.data;
};

export const createAdminBlogCategory = async (categoryData: Partial<BlogCategory>): Promise<BlogCategory> => {
    const response = await api.post(`${ADMIN_BASE}/blog-categories/`, categoryData);
    return response.data;
};

export const updateAdminBlogCategory = async (id: string, categoryData: Partial<BlogCategory>): Promise<BlogCategory> => {
    const response = await api.put(`${ADMIN_BASE}/blog-categories/${id}/`, categoryData);
    return response.data;
};

export const deleteAdminBlogCategory = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/blog-categories/${id}/`);
};

// --- Blogs ---
export const getAdminBlogs = async (): Promise<BlogPost[]> => {
    const response = await api.get(`${ADMIN_BASE}/blogs/`);
    return response.data;
};

export const createAdminBlog = async (blogData: any): Promise<BlogPost> => {
    const isFormData = blogData instanceof FormData;
    const response = await api.post(`${ADMIN_BASE}/blogs/`, blogData, {
        headers: isFormData ? { 'Content-Type': undefined } : {}
    });
    return response.data;
};

export const updateAdminBlog = async (id: string, blogData: any): Promise<BlogPost> => {
    const isFormData = blogData instanceof FormData;
    const response = await api.patch(`${ADMIN_BASE}/blogs/${id}/`, blogData, {
        headers: isFormData ? { 'Content-Type': undefined } : {}
    });
    return response.data;
};

export const deleteAdminBlog = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/blogs/${id}/`);
};

// --- Blog Comments ---
export const getAdminBlogComments = async (): Promise<BlogComment[]> => {
    const response = await api.get(`${ADMIN_BASE}/blog-comments/`);
    return response.data;
};

export const updateAdminBlogComment = async (id: string, commentData: Partial<BlogComment>): Promise<BlogComment> => {
    const response = await api.put(`${ADMIN_BASE}/blog-comments/${id}/`, commentData);
    return response.data;
};

export const deleteAdminBlogComment = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/blog-comments/${id}/`);
};

// --- Promo Codes ---
export const getAdminCoupons = async (): Promise<Coupon[]> => {
    const response = await api.get(`${ADMIN_BASE}/promo-codes/`);
    return response.data;
};

export const createAdminCoupon = async (couponData: Partial<Coupon>): Promise<Coupon> => {
    const response = await api.post(`${ADMIN_BASE}/promo-codes/`, couponData);
    return response.data;
};

export const updateAdminCoupon = async (id: string, couponData: Partial<Coupon>): Promise<Coupon> => {
    const response = await api.put(`${ADMIN_BASE}/promo-codes/${id}/`, couponData);
    return response.data;
};

export const deleteAdminCoupon = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/promo-codes/${id}/`);
};

export const getOverdueInstallments = async (): Promise<AdminInstallmentSchedule[]> => {
    const response = await api.get(`${ADMIN_BASE}/installments/overdue/`);
    return response.data;
};

// --- Service Requests ---
export const getAdminServiceRequests = async (): Promise<ServiceRequest[]> => {
    const response = await api.get(`${ADMIN_BASE}/service-requests/`);
    return response.data;
};

export const updateAdminServiceRequest = async (id: string, requestData: Partial<ServiceRequest>): Promise<ServiceRequest> => {
    const response = await api.put(`${ADMIN_BASE}/service-requests/${id}/`, requestData);
    return response.data;
};

export const deleteAdminServiceRequest = async (id: string): Promise<void> => {
    await api.delete(`${ADMIN_BASE}/service-requests/${id}/`);
};
export const adminService = {
    getAdminStats,
    getRecentTransactions,
    getAdminCourses, createAdminCourse, updateAdminCourse, deleteAdminCourse,
    getAdminTickets, updateAdminTicketStatus, getAdminTicketDetail, replyToAdminTicket,
    getAdminBooks, createAdminBook, updateAdminBook, deleteAdminBook,
    getAdminStudents, createAdminStudent, updateAdminStudent, deleteAdminStudent,
    getAdminInstructors, createAdminInstructor: createAdminInstructorAccount, updateAdminInstructor, deleteAdminInstructor,
    getAdminOrders, updateAdminOrder, deleteAdminOrder,
    getAdminConsultations, updateAdminConsultation, deleteAdminConsultation,
    getAdminCourseCategories, createAdminCourseCategory, updateAdminCourseCategory, deleteAdminCourseCategory,
    getAdminBookCategories, createAdminBookCategory, updateAdminBookCategory, deleteAdminBookCategory,
    getAdminTicketCategories, createAdminTicketCategory, updateAdminTicketCategory, deleteAdminTicketCategory,
    getAdminQuizAttempts, getAdminQuizAttemptDetail, deleteAdminQuizAttempt,
    getAdminEnrollments, createAdminEnrollment, updateAdminEnrollment, deleteAdminEnrollment,
    getAdminEnrollmentFeed,
    getAdminCourseDetails,
    createAdminModule, updateAdminModule, deleteAdminModule,
    createAdminLesson, updateAdminLesson, deleteAdminLesson,
    createAdminBatch, updateAdminBatch, deleteAdminBatch,
    createAdminLiveSession, updateAdminLiveSession, deleteAdminLiveSession,
    getAdminQuizQuestions, createAdminQuizQuestion, updateAdminQuizQuestion, deleteAdminQuizQuestion,
    getAdminBlogCategories, createAdminBlogCategory, updateAdminBlogCategory, deleteAdminBlogCategory,
    getAdminBlogs, createAdminBlog, updateAdminBlog, deleteAdminBlog,
    getAdminBlogComments, updateAdminBlogComment, deleteAdminBlogComment,
    getAdminCoupons, createAdminCoupon, updateAdminCoupon, deleteAdminCoupon,
    getAdminBatches,
    getOverdueInstallments,
    getAdminServiceRequests, updateAdminServiceRequest, deleteAdminServiceRequest,
    toggleAdminEnrollmentRestriction
};

export default adminService;
