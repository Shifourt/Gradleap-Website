import React, { useState, useEffect } from 'react';
import { adminService } from '../api/adminService';
import { Student, Course, Batch, Book, Enrollment } from '../utils/adminTypes';
import { Search, BookOpen, GraduationCap, Users } from 'lucide-react';

interface EnrollmentFormProps {
    initialData?: Enrollment;
    onSubmit: (data: any) => Promise<void>;
    isLoading?: boolean;
}

export const EnrollmentForm = ({ initialData, onSubmit, isLoading }: EnrollmentFormProps) => {
    const [students, setStudents] = useState<Student[]>([]);
    const [allCourses, setAllCourses] = useState<Course[]>([]);
    const [batches, setBatches] = useState<Batch[]>([]);
    const [books, setBooks] = useState<Book[]>([]);

    const [searchStudent, setSearchStudent] = useState('');
    const [itemType, setItemType] = useState<'COURSE' | 'BATCH' | 'BOOK'>('COURSE');
    
    // Filtering states
    const [selectedCourseForBatch, setSelectedCourseForBatch] = useState<string>('');
    const [selectedBookType, setSelectedBookType] = useState<'DIGITAL' | 'PHYSICAL' | ''>('');

    const [formData, setFormData] = useState<any>({
        user: initialData?.user || '',
        course: initialData?.course || '',
        batch: initialData?.batch || '',
        book: initialData?.book || '',
    });

    useEffect(() => {
        fetchResources();
    }, []);

    const fetchResources = async () => {
        try {
            const [s, c, b, bk] = await Promise.all([
                adminService.getAdminStudents(),
                adminService.getAdminCourses(),
                adminService.getAdminBatches(),
                adminService.getAdminBooks()
            ]);
            setStudents(s);
            setAllCourses(c || []);
            setBatches(b || []);
            setBooks(bk || []);
        } catch (error) {
            console.error("Failed to fetch resources", error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const payload: any = { user: formData.user };
        if (itemType === 'COURSE') payload.course = formData.course;
        else if (itemType === 'BATCH') payload.batch = formData.batch;
        else if (itemType === 'BOOK') payload.book = formData.book;
        
        await onSubmit(payload);
    };

    const filteredStudents = students.filter(s => 
        s.name.toLowerCase().includes(searchStudent.toLowerCase()) || 
        s.email.toLowerCase().includes(searchStudent.toLowerCase())
    );

    const recordedCourses = allCourses.filter(c => c.course_type === 'RECORDED');
    const liveCourses = allCourses.filter(c => c.course_type === 'LIVE');
    
    // Filter batches based on selected live course
    // IMPORTANT: Check both 'course' (ID) and ensure IDs are strings/numbers as appropriate
    const filteredBatches = selectedCourseForBatch 
        ? batches.filter(b => String(b.course) === String(selectedCourseForBatch))
        : [];

    // Filter books based on selected type (Physical/Digital)
    const filteredBooks = selectedBookType 
        ? books.filter(b => b.product_type === selectedBookType)
        : books;

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Student Selection */}
            <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest px-1">Select Student</label>
                <div className="relative mb-2">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                        type="text" 
                        placeholder="Search student by name or email..."
                        value={searchStudent}
                        onChange={(e) => setSearchStudent(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                    />
                </div>
                <div className="max-h-40 overflow-y-auto border border-slate-100 rounded-xl bg-white shadow-inner">
                    {filteredStudents.map(student => (
                        <div 
                            key={student.id}
                            onClick={() => setFormData({...formData, user: student.id})}
                            className={`p-3 cursor-pointer flex items-center justify-between border-b border-slate-50 last:border-0 hover:bg-blue-50/50 transition-colors ${formData.user === student.id ? 'bg-blue-50' : ''}`}
                        >
                            <div>
                                <div className="text-sm font-bold text-slate-900">{student.name}</div>
                                <div className="text-[10px] text-slate-400 font-medium">{student.email}</div>
                            </div>
                            {formData.user === student.id && <div className="w-2 h-2 rounded-full bg-blue-600 shadow-lg shadow-blue-500/50" />}
                        </div>
                    ))}
                    {filteredStudents.length === 0 && <div className="p-4 text-center text-xs text-slate-400 italic">No students found.</div>}
                </div>
            </div>

            {/* Type Selection */}
            <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest px-1">Enrollment For</label>
                <div className="grid grid-cols-3 gap-2">
                    {[
                        { id: 'COURSE', label: 'Recorded', icon: GraduationCap },
                        { id: 'BATCH', label: 'Live Batch', icon: Users },
                        { id: 'BOOK', label: 'Book', icon: BookOpen },
                    ].map((type) => (
                        <button
                            key={type.id}
                            type="button"
                            onClick={() => {
                                setItemType(type.id as any);
                                // Reset form data when type changes
                                setFormData({ ...formData, course: '', batch: '', book: '' });
                                setSelectedCourseForBatch('');
                                setSelectedBookType('');
                            }}
                            className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-all ${
                                itemType === type.id 
                                ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-600/20 active:scale-95' 
                                : 'bg-slate-50 border-slate-200 text-slate-400 hover:border-blue-200 hover:bg-slate-100'
                            }`}
                        >
                            <type.icon size={18} />
                            <span className="text-[10px] font-black tracking-tight">{type.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Item Selection Logic */}
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                {itemType === 'COURSE' && (
                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest px-1">Select Recorded Course</label>
                        <select
                            required
                            value={formData.course}
                            onChange={(e) => setFormData({...formData, course: e.target.value})}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                        >
                            <option value="">Choose a course...</option>
                            {recordedCourses.map(c => (
                                <option key={c.id} value={c.id}>{c.title}</option>
                            ))}
                        </select>
                    </div>
                )}

                {itemType === 'BATCH' && (
                    <>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest px-1">1. Select Live Course</label>
                            <select
                                required
                                value={selectedCourseForBatch}
                                onChange={(e) => {
                                    setSelectedCourseForBatch(e.target.value);
                                    setFormData({...formData, batch: ''});
                                }}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                            >
                                <option value="">Choose a live course...</option>
                                {liveCourses.map(c => (
                                    <option key={c.id} value={c.id}>{c.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className={!selectedCourseForBatch ? 'opacity-50 pointer-events-none' : ''}>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest px-1">2. Select Batch</label>
                            <select
                                required
                                value={formData.batch}
                                onChange={(e) => setFormData({...formData, batch: e.target.value})}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                            >
                                <option value="">{selectedCourseForBatch ? 'Choose a batch...' : 'Select a course first'}</option>
                                {filteredBatches.map(b => (
                                    <option key={b.id} value={b.id}>{b.name} (Starts: {b.start_date})</option>
                                ))}
                                {selectedCourseForBatch && filteredBatches.length === 0 && (
                                    <option disabled>No active batches found for this course</option>
                                )}
                            </select>
                        </div>
                    </>
                )}

                {itemType === 'BOOK' && (
                    <>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest px-1">1. Select Book Type</label>
                            <select
                                value={selectedBookType}
                                onChange={(e) => {
                                    setSelectedBookType(e.target.value as any);
                                    setFormData({...formData, book: ''});
                                }}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                            >
                                <option value="">All Types</option>
                                <option value="DIGITAL">Digital (E-Book)</option>
                                <option value="PHYSICAL">Physical (Hardcopy)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest px-1">2. Select Book Name</label>
                            <select
                                required
                                value={formData.book}
                                onChange={(e) => setFormData({...formData, book: e.target.value})}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                            >
                                <option value="">Choose a book name...</option>
                                {filteredBooks.map(bk => (
                                    <option key={bk.id} value={bk.id}>
                                        {bk.title} {!selectedBookType && `(${bk.product_type})`}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </>
                )}
            </div>

            <div className="pt-4 flex flex-col gap-3">
                <button
                    type="submit"
                    disabled={isLoading || !formData.user || (itemType === 'BATCH' && !formData.batch) || (itemType === 'COURSE' && !formData.course) || (itemType === 'BOOK' && !formData.book)}
                    className="w-full py-4 bg-blue-600 text-white rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 disabled:grayscale disabled:opacity-50 active:scale-[0.98]"
                >
                    {isLoading ? 'Processing...' : 'Confirm Enrollment'}
                </button>
                <div className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-tight">Access will be granted instantly upon submission</div>
            </div>
        </form>
    );
};
