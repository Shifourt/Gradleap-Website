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
    ServiceRequest,
    FreeResource,
    Bundle
} from '../utils/adminTypes';

// Prefix for all admin endpoints
const ADMIN_BASE = '/admin';

// --- Dashboard Overview ---
export const getAdminStats = () => api.get(`${ADMIN_BASE}/stats/`);

export const getRecentTransactions = (): Promise<Transaction[]> => 
    api.get(`${ADMIN_BASE}/transactions/recent/`);

export const getAdminEnrollmentFeed = () => 
    api.get(`${ADMIN_BASE}/dashboard/enrollment-feed/`);

// --- Courses ---
export const getAdminCourses = (): Promise<Course[]> => 
    api.get(`${ADMIN_BASE}/courses/`);

export const createAdminCourse = (courseData: any): Promise<Course> => 
    api.post(`${ADMIN_BASE}/courses/`, courseData);

export const updateAdminCourse = (id: string, courseData: any): Promise<Course> => 
    api.put(`${ADMIN_BASE}/courses/${id}/`, courseData);

export const deleteAdminCourse = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/courses/${id}/`);

// --- Support Tickets ---
export const getAdminTickets = (): Promise<SupportTicket[]> => 
    api.get(`${ADMIN_BASE}/tickets/`);

export const updateAdminTicketStatus = (id: string, status: string): Promise<SupportTicket> => 
    api.patch(`${ADMIN_BASE}/tickets/${id}/`, { status });

export const getAdminTicketDetail = (id: string): Promise<SupportTicket> => 
    api.get(`${ADMIN_BASE}/tickets/${id}/`);

export const replyToAdminTicket = (id: string, replyData: FormData): Promise<void> => 
    api.post(`${ADMIN_BASE}/tickets/${id}/reply/`, replyData);

// --- Books ---
export const getAdminBooks = (): Promise<Book[]> => 
    api.get(`${ADMIN_BASE}/books/`);

export const createAdminBook = (bookData: any): Promise<Book> => 
    api.post(`${ADMIN_BASE}/books/`, bookData);

export const updateAdminBook = (id: string, bookData: any): Promise<Book> => 
    api.put(`${ADMIN_BASE}/books/${id}/`, bookData);

export const deleteAdminBook = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/books/${id}/`);

// --- Students ---
export const getAdminStudents = (): Promise<Student[]> => 
    api.get(`${ADMIN_BASE}/students/`);

export const createAdminStudent = (studentData: Partial<Student>): Promise<Student> => 
    api.post(`${ADMIN_BASE}/students/`, studentData);

export const updateAdminStudent = (id: string, studentData: Partial<Student>): Promise<Student> => 
    api.put(`${ADMIN_BASE}/students/${id}/`, studentData);

export const deleteAdminStudent = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/students/${id}/`);

// --- Instructors ---
export const getAdminInstructors = (): Promise<Instructor[]> => 
    api.get(`${ADMIN_BASE}/instructors/`);

export const createAdminInstructorAccount = (instructorData: any): Promise<Instructor> => 
    api.post(`${ADMIN_BASE}/instructors/`, instructorData);

export const updateAdminInstructor = (id: string, instructorData: any): Promise<Instructor> => 
    api.put(`${ADMIN_BASE}/instructors/${id}/`, instructorData);

export const deleteAdminInstructor = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/instructors/${id}/`);

// --- Orders ---
export const getAdminOrders = (): Promise<Order[]> => 
    api.get(`${ADMIN_BASE}/orders/`);

export const updateAdminOrder = (id: string, orderData: Partial<Order>): Promise<Order> => 
    api.put(`${ADMIN_BASE}/orders/${id}/`, orderData);

export const deleteAdminOrder = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/orders/${id}/`);

// --- Consultations ---
export const getAdminConsultations = (): Promise<Consultation[]> => 
    api.get(`${ADMIN_BASE}/consultations/`);

export const updateAdminConsultation = (id: string, consultationData: Partial<Consultation>): Promise<Consultation> => 
    api.put(`${ADMIN_BASE}/consultations/${id}/`, consultationData);

export const deleteAdminConsultation = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/consultations/${id}/`);

// --- Course Categories ---
export const getAdminCourseCategories = (): Promise<CourseCategory[]> => 
    api.get(`${ADMIN_BASE}/course-categories/`);

export const createAdminCourseCategory = (categoryData: Partial<CourseCategory>): Promise<CourseCategory> => 
    api.post(`${ADMIN_BASE}/course-categories/`, categoryData);

export const updateAdminCourseCategory = (id: string, categoryData: Partial<CourseCategory>): Promise<CourseCategory> => 
    api.put(`${ADMIN_BASE}/course-categories/${id}/`, categoryData);

export const deleteAdminCourseCategory = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/course-categories/${id}/`);

// --- Book Categories ---
export const getAdminBookCategories = (): Promise<BookCategory[]> => 
    api.get(`${ADMIN_BASE}/book-categories/`);

export const createAdminBookCategory = (categoryData: Partial<BookCategory>): Promise<BookCategory> => 
    api.post(`${ADMIN_BASE}/book-categories/`, categoryData);

export const updateAdminBookCategory = (id: string, categoryData: Partial<BookCategory>): Promise<BookCategory> => 
    api.put(`${ADMIN_BASE}/book-categories/${id}/`, categoryData);

export const deleteAdminBookCategory = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/book-categories/${id}/`);

// --- Ticket Categories ---
export const getAdminTicketCategories = (): Promise<TicketCategory[]> => 
    api.get(`${ADMIN_BASE}/ticket-categories/`);

export const createAdminTicketCategory = (categoryData: Partial<TicketCategory>): Promise<TicketCategory> => 
    api.post(`${ADMIN_BASE}/ticket-categories/`, categoryData);

export const updateAdminTicketCategory = (id: string, categoryData: Partial<TicketCategory>): Promise<TicketCategory> => 
    api.put(`${ADMIN_BASE}/ticket-categories/${id}/`, categoryData);

export const deleteAdminTicketCategory = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/ticket-categories/${id}/`);

// --- Quiz Attempts ---
export const getAdminQuizAttempts = (): Promise<QuizAttempt[]> => 
    api.get(`${ADMIN_BASE}/quiz-attempts/`);

export const getAdminQuizAttemptDetail = (id: string): Promise<QuizAttempt> => 
    api.get(`${ADMIN_BASE}/quiz-attempts/${id}/`);

export const deleteAdminQuizAttempt = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/quiz-attempts/${id}/`);

// --- Enrollments ---
export const getAdminEnrollments = (): Promise<Enrollment[]> => 
    api.get(`${ADMIN_BASE}/enrollments/`);

export const createAdminEnrollment = (enrollmentData: Partial<Enrollment>): Promise<Enrollment> => 
    api.post(`${ADMIN_BASE}/enrollments/`, enrollmentData);

export const updateAdminEnrollment = (id: string, enrollmentData: Partial<Enrollment>): Promise<Enrollment> => 
    api.put(`${ADMIN_BASE}/enrollments/${id}/`, enrollmentData);

export const toggleAdminEnrollmentRestriction = (id: string): Promise<any> => 
    api.post(`${ADMIN_BASE}/enrollments/${id}/toggle-restriction/`);

// --- Course Details (Curriculum & Batches) ---
export const getAdminCourseDetails = (id: string): Promise<Course & { modules: Module[], batches: Batch[] }> => 
    api.get(`${ADMIN_BASE}/courses/${id}/`);

export const createAdminModule = (courseId: string, moduleData: any): Promise<Module> => 
    api.post(`${ADMIN_BASE}/courses/${courseId}/modules/`, moduleData);

export const updateAdminModule = (moduleId: string, moduleData: any): Promise<Module> => 
    api.put(`${ADMIN_BASE}/modules/${moduleId}/`, moduleData);

export const deleteAdminModule = (moduleId: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/modules/${moduleId}/`);

export const createAdminLesson = (moduleId: string, lessonData: any): Promise<Lesson> => 
    api.post(`${ADMIN_BASE}/modules/${moduleId}/lessons/`, lessonData);

export const updateAdminLesson = (lessonId: string, lessonData: any): Promise<Lesson> => 
    api.put(`${ADMIN_BASE}/lessons/${lessonId}/`, lessonData);

export const deleteAdminLesson = (lessonId: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/lessons/${lessonId}/`);

export const createAdminBatch = (courseId: string, batchData: any): Promise<Batch> => 
    api.post(`${ADMIN_BASE}/courses/${courseId}/batches/`, batchData);

export const updateAdminBatch = (batchId: string, batchData: any): Promise<Batch> => 
    api.put(`${ADMIN_BASE}/batches/${batchId}/`, batchData);

export const getAdminBatches = (): Promise<Batch[]> => 
    api.get(`${ADMIN_BASE}/batches/`);

export const deleteAdminBatch = (batchId: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/batches/${batchId}/`);

// --- Live Sessions ---
export const createAdminLiveSession = (batchId: string, sessionData: any): Promise<LiveSession> => 
    api.post(`${ADMIN_BASE}/batches/${batchId}/sessions/`, sessionData);

export const updateAdminLiveSession = (sessionId: string, sessionData: any): Promise<LiveSession> => 
    api.put(`${ADMIN_BASE}/sessions/${sessionId}/`, sessionData);

export const deleteAdminLiveSession = (sessionId: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/sessions/${sessionId}/`);

export const deleteAdminEnrollment = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/enrollments/${id}/`);

// --- Quiz Questions ---
export const getAdminQuizQuestions = (lessonId?: string, liveSessionId?: string): Promise<QuizQuestion[]> => {
    const params: any = {};
    if (lessonId) params.lesson_id = lessonId;
    if (liveSessionId) params.live_session_id = liveSessionId;
    return api.get(`${ADMIN_BASE}/quiz-questions/`, { params });
};

export const createAdminQuizQuestion = (questionData: any): Promise<QuizQuestion> => 
    api.post(`${ADMIN_BASE}/quiz-questions/`, questionData);

export const updateAdminQuizQuestion = (id: string, questionData: any): Promise<QuizQuestion> => 
    api.put(`${ADMIN_BASE}/quiz-questions/${id}/`, questionData);

export const deleteAdminQuizQuestion = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/quiz-questions/${id}/`);

// --- Blog Categories ---
export const getAdminBlogCategories = (): Promise<BlogCategory[]> => 
    api.get(`${ADMIN_BASE}/blog-categories/`);

export const createAdminBlogCategory = (categoryData: Partial<BlogCategory>): Promise<BlogCategory> => 
    api.post(`${ADMIN_BASE}/blog-categories/`, categoryData);

export const updateAdminBlogCategory = (id: string, categoryData: Partial<BlogCategory>): Promise<BlogCategory> => 
    api.put(`${ADMIN_BASE}/blog-categories/${id}/`, categoryData);

export const deleteAdminBlogCategory = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/blog-categories/${id}/`);

// --- Blogs ---
export const getAdminBlogs = (): Promise<BlogPost[]> => 
    api.get(`${ADMIN_BASE}/blogs/`);

export const createAdminBlog = (blogData: any): Promise<BlogPost> => 
    api.post(`${ADMIN_BASE}/blogs/`, blogData);

export const updateAdminBlog = (id: string, blogData: any): Promise<BlogPost> => 
    api.patch(`${ADMIN_BASE}/blogs/${id}/`, blogData);

export const deleteAdminBlog = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/blogs/${id}/`);

// --- Blog Comments ---
export const getAdminBlogComments = (): Promise<BlogComment[]> => 
    api.get(`${ADMIN_BASE}/blog-comments/`);

export const updateAdminBlogComment = (id: string, commentData: Partial<BlogComment>): Promise<BlogComment> => 
    api.put(`${ADMIN_BASE}/blog-comments/${id}/`, commentData);

export const deleteAdminBlogComment = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/blog-comments/${id}/`);

// --- Promo Codes ---
export const getAdminCoupons = (): Promise<Coupon[]> => 
    api.get(`${ADMIN_BASE}/promo-codes/`);

export const createAdminCoupon = (couponData: Partial<Coupon>): Promise<Coupon> => 
    api.post(`${ADMIN_BASE}/promo-codes/`, couponData);

export const updateAdminCoupon = (id: string, couponData: Partial<Coupon>): Promise<Coupon> => 
    api.put(`${ADMIN_BASE}/promo-codes/${id}/`, couponData);

export const deleteAdminCoupon = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/promo-codes/${id}/`);

export const getOverdueInstallments = (): Promise<AdminInstallmentSchedule[]> => 
    api.get(`${ADMIN_BASE}/installments/overdue/`);

// --- Service Requests ---
export const getAdminServiceRequests = (): Promise<ServiceRequest[]> => 
    api.get(`${ADMIN_BASE}/service-requests/`);

export const updateAdminServiceRequest = (id: string, requestData: Partial<ServiceRequest>): Promise<ServiceRequest> => 
    api.put(`${ADMIN_BASE}/service-requests/${id}/`, requestData);

export const deleteAdminServiceRequest = (id: string): Promise<void> => 
    api.delete(`${ADMIN_BASE}/service-requests/${id}/`);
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
    toggleAdminEnrollmentRestriction,
    getAdminResources: (): Promise<FreeResource[]> => api.get(`${ADMIN_BASE}/resources/`),
    createAdminResource: (data: FormData): Promise<FreeResource> => api.post(`${ADMIN_BASE}/resources/`, data),
    updateAdminResource: (id: string, data: FormData): Promise<FreeResource> => api.patch(`${ADMIN_BASE}/resources/${id}/`, data),
    deleteAdminResource: (id: string): Promise<void> => api.delete(`${ADMIN_BASE}/resources/${id}/`),
    getAdminBundles: (): Promise<Bundle[]> => api.get(`${ADMIN_BASE}/bundles/`),
    createAdminBundle: (data: FormData): Promise<Bundle> => api.post(`${ADMIN_BASE}/bundles/`, data),
    updateAdminBundle: (id: string, data: FormData): Promise<Bundle> => api.patch(`${ADMIN_BASE}/bundles/${id}/`, data),
    deleteAdminBundle: (id: string): Promise<void> => api.delete(`${ADMIN_BASE}/bundles/${id}/`)
};

export default adminService;
