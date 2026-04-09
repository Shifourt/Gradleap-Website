import React, { useState, useEffect } from 'react';
import { adminService } from '../api/adminService';
import { Student, Course, Batch, Book, Enrollment } from '../utils/adminTypes';
import { Search, BookOpen, GraduationCap, Users, X, CheckCircle2, Plus } from 'lucide-react';
import { useAdminForm } from '../hooks/useAdminForm';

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

    const {
        formData,
        setFormData,
        isEditing
    } = useAdminForm<any>({
        initialData: {
            user: initialData?.user || '',
            course: initialData?.course || '',
            batch: initialData?.batch || '',
            book: initialData?.book || '',
            id: initialData?.id
        }
    });

    useEffect(() => {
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
        fetchResources();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const payload: any = { user: formData.user };
        if (itemType === 'COURSE') payload.course = formData.course;
        else if (itemType === 'BATCH') payload.batch = formData.batch;
        else if (itemType === 'BOOK') payload.book = formData.book;
        
        await onSubmit(payload);
    };

    const filteredStudents = students.filter(s => 
        (s.name || '').toLowerCase().includes(searchStudent.toLowerCase()) || 
        (s.email || '').toLowerCase().includes(searchStudent.toLowerCase())
    );

    const recordedCourses = allCourses.filter(c => c.course_type === 'RECORDED');
    const liveCourses = allCourses.filter(c => c.course_type === 'LIVE');
    
    const filteredBatches = selectedCourseForBatch 
        ? batches.filter(b => String(b.course) === String(selectedCourseForBatch))
        : [];

    const filteredBooks = selectedBookType 
        ? books.filter(b => b.product_type === selectedBookType)
        : books;

    const selectedStudent = students.find(s => s.id === formData.user);

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[85vh] overflow-y-auto px-1 pr-1 custom-scrollbar">
            
            {/* Student Selection Section */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">1. Select Student</h3>
                </div>

                {selectedStudent ? (
                    <div className="flex items-center justify-between p-3 bg-slate-900 rounded-lg text-white shadow-sm">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-black uppercase text-xs">
                                {selectedStudent.name.charAt(0)}
                            </div>
                            <div>
                                <div className="text-xs font-black">{selectedStudent.name}</div>
                                <div className="text-[10px] opacity-60 font-bold">{selectedStudent.email}</div>
                            </div>
                        </div>
                        <button type="button" onClick={() => setFormData({...formData, user: ''})} className="p-1.5 hover:bg-white/10 rounded-md">
                            <X size={14}/>
                        </button>
                    </div>
                ) : (
                    <div className="space-y-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                            <input 
                                type="text" 
                                placeholder="Search student name or email..."
                                value={searchStudent}
                                onChange={(e) => setSearchStudent(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold focus:ring-1 focus:ring-blue-500/20 outline-none"
                            />
                        </div>
                        <div className="max-h-40 overflow-y-auto border border-slate-200 rounded-lg bg-white divide-y divide-slate-100 custom-scrollbar">
                            {filteredStudents.map(student => (
                                <div 
                                    key={student.id}
                                    onClick={() => setFormData({...formData, user: student.id})}
                                    className="p-3 cursor-pointer flex items-center justify-between hover:bg-slate-50 active:bg-slate-100 transition-colors"
                                >
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[9px] font-black text-slate-500 uppercase">
                                            {student.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="text-[11px] font-black text-slate-800">{student.name}</div>
                                            <div className="text-[9px] text-slate-400 font-bold">{student.email}</div>
                                        </div>
                                    </div>
                                    <Plus size={12} className="text-slate-400"/>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Type Selection */}
            <div className="px-1 space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">2. Item Type</label>
                <div className="flex gap-2">
                    {[
                        { id: 'COURSE', label: 'Recorded' },
                        { id: 'BATCH', label: 'Live' },
                        { id: 'BOOK', label: 'Book' },
                    ].map((type) => (
                        <button
                            key={type.id}
                            type="button"
                            onClick={() => {
                                setItemType(type.id as any);
                                setFormData({ ...formData, course: '', batch: '', book: '' });
                                setSelectedCourseForBatch('');
                                setSelectedBookType('');
                            }}
                            className={`flex-1 py-2 px-3 rounded-lg text-[10px] font-black uppercase tracking-widest border transition-colors ${
                                itemType === type.id 
                                ? 'bg-slate-900 border-slate-900 text-white shadow-sm' 
                                : 'bg-white border-slate-200 text-slate-400 hover:bg-slate-50'
                            }`}
                        >
                            {type.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Item Selection Logic */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">3. Select Resource</h3>
                </div>

                {itemType === 'COURSE' && (
                    <div className="space-y-1">
                        <label className="block text-[9px] font-black uppercase text-slate-400">Recorded Course</label>
                        <select
                            required
                            value={formData.course}
                            onChange={(e) => setFormData({...formData, course: e.target.value})}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-black outline-none"
                        >
                            <option value="">-- Choose recorded course --</option>
                            {recordedCourses.map(c => (
                                <option key={c.id} value={c.id}>{c.title}</option>
                            ))}
                        </select>
                    </div>
                )}

                {itemType === 'BATCH' && (
                    <div className="space-y-3">
                        <div className="space-y-1">
                            <label className="block text-[9px] font-black uppercase text-slate-400">Step A: Course Catalog</label>
                            <select
                                required
                                value={selectedCourseForBatch}
                                onChange={(e) => {
                                    setSelectedCourseForBatch(e.target.value);
                                    setFormData({...formData, batch: ''});
                                }}
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-black outline-none"
                            >
                                <option value="">-- Choose live course --</option>
                                {liveCourses.map(c => (
                                    <option key={c.id} value={c.id}>{c.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className={!selectedCourseForBatch ? 'opacity-40 grayscale pointer-events-none' : ''}>
                            <label className="block text-[9px] font-black uppercase text-slate-400">Step B: Active Batch</label>
                            <select
                                required
                                value={formData.batch}
                                onChange={(e) => setFormData({...formData, batch: e.target.value})}
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-black outline-none"
                            >
                                <option value="">{selectedCourseForBatch ? '-- Select batch --' : 'Awaiting course...'}</option>
                                {filteredBatches.map(b => (
                                    <option key={b.id} value={b.id}>{b.name} ({b.start_date})</option>
                                ))}
                            </select>
                        </div>
                    </div>
                )}

                {itemType === 'BOOK' && (
                    <div className="space-y-3">
                        <div className="space-y-1">
                            <label className="block text-[9px] font-black uppercase text-slate-400">Inventory Filter</label>
                            <select
                                value={selectedBookType}
                                onChange={(e) => {
                                    setSelectedBookType(e.target.value as any);
                                    setFormData({...formData, book: ''});
                                }}
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-black outline-none"
                            >
                                <option value="">All Products</option>
                                <option value="DIGITAL">E-Book</option>
                                <option value="PHYSICAL">Hardcopy</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="block text-[9px] font-black uppercase text-slate-400">Product Name</label>
                            <select
                                required
                                value={formData.book}
                                onChange={(e) => setFormData({...formData, book: e.target.value})}
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-black outline-none"
                            >
                                <option value="">-- Choose resource --</option>
                                {filteredBooks.map(bk => (
                                    <option key={bk.id} value={bk.id}>
                                        {bk.title} {!selectedBookType && `(${bk.product_type})`}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                )}
            </div>

            {/* Submission Section */}
            <div className="pt-2">
                <button
                    type="submit"
                    disabled={isLoading || !formData.user || (itemType === 'BATCH' && !formData.batch) || (itemType === 'COURSE' && !formData.course) || (itemType === 'BOOK' && !formData.book)}
                    className="w-full py-3 bg-slate-900 text-white rounded-lg text-xs font-black uppercase tracking-widest hover:bg-black transition-all shadow-md disabled:opacity-30 disabled:grayscale active:scale-95"
                >
                    {isLoading ? 'ENROLLING...' : 'CONFIRM ENROLLMENT'}
                </button>
                <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest text-center mt-3">
                    Instant Activation • Auto Email Notification
                </p>
            </div>
        </form>
    );
};
