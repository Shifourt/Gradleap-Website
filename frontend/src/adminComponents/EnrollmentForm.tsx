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
        <form onSubmit={handleSubmit} className="space-y-8 max-h-[80vh] overflow-y-auto px-1 pr-4 custom-scrollbar">
            
            {/* Student Selection Section */}
            <div className="bg-slate-50 border border-slate-100 rounded-[2rem] p-8 space-y-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-2">
                    <h3 className="text-sm font-black uppercase tracking-widest text-blue-900">1. Identity Verification</h3>
                    <Users size={20} className="text-blue-400 opacity-60"/>
                </div>

                {selectedStudent ? (
                    <div className="flex items-center justify-between p-4 bg-blue-600 rounded-2xl text-white shadow-xl shadow-blue-500/20 animate-in zoom-in-95 duration-300">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-black uppercase text-sm">
                                {selectedStudent.name.charAt(0)}
                            </div>
                            <div>
                                <div className="text-sm font-black tracking-tight">{selectedStudent.name}</div>
                                <div className="text-[10px] font-bold opacity-80">{selectedStudent.email}</div>
                            </div>
                        </div>
                        <button type="button" onClick={() => setFormData({...formData, user: ''})} className="p-2 hover:bg-white/20 rounded-xl transition-all">
                            <X size={16}/>
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                                type="text" 
                                placeholder="Start typing student name or email..."
                                value={searchStudent}
                                onChange={(e) => setSearchStudent(e.target.value)}
                                className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all outline-none"
                            />
                        </div>
                        <div className="max-h-48 overflow-y-auto border border-slate-100 rounded-[1.5rem] bg-white divide-y divide-slate-50 custom-scrollbar shadow-inner">
                            {filteredStudents.map(student => (
                                <div 
                                    key={student.id}
                                    onClick={() => setFormData({...formData, user: student.id})}
                                    className="p-4 cursor-pointer flex items-center justify-between hover:bg-blue-50/50 transition-all active:scale-[0.98]"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400 uppercase">
                                            {student.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="text-xs font-black text-slate-800">{student.name}</div>
                                            <div className="text-[10px] text-slate-400 font-bold">{student.email}</div>
                                        </div>
                                    </div>
                                    <Plus size={14} className="text-slate-300"/>
                                </div>
                            ))}
                            {filteredStudents.length === 0 && (
                                <div className="p-8 text-center text-xs text-slate-400 font-bold italic">No matching students found.</div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Type Selection */}
            <div className="space-y-6 px-1">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-2">
                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">2. Grant Access To</h3>
                </div>
                <div className="grid grid-cols-3 gap-3">
                    {[
                        { id: 'COURSE', label: 'Recorded', icon: GraduationCap, color: 'blue' },
                        { id: 'BATCH', label: 'Live Batch', icon: Users, color: 'rose' },
                        { id: 'BOOK', label: 'Inventory', icon: BookOpen, color: 'emerald' },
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
                            className={`flex flex-col items-center gap-3 p-5 rounded-[2rem] border-2 transition-all duration-300 group ${
                                itemType === type.id 
                                ? `bg-${type.color}-600 border-${type.color}-600 text-white shadow-2xl shadow-${type.color}-600/30 active:scale-95` 
                                : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200 hover:bg-slate-50'
                            }`}
                        >
                            <div className={`p-3 rounded-full transition-colors ${itemType === type.id ? 'bg-white/20' : 'bg-slate-50 text-slate-400 group-hover:text-slate-600'}`}>
                                <type.icon size={22} className="stroke-[2.5]"/>
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest">{type.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Item Selection Logic */}
            <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm space-y-6 animate-in slide-in-from-top-4 duration-500">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-2">
                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-800">3. Resource Details</h3>
                    <CheckCircle2 size={18} className="text-emerald-500 ml-auto opacity-60"/>
                </div>

                {itemType === 'COURSE' && (
                    <div className="space-y-1.5">
                        <label className="block text-[10px] font-black uppercase text-slate-500 ml-1">Choose Recorded Course</label>
                        <select
                            required
                            value={formData.course}
                            onChange={(e) => setFormData({...formData, course: e.target.value})}
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-black focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all outline-none appearance-none cursor-pointer"
                        >
                            <option value="">-- Click to select course --</option>
                            {recordedCourses.map(c => (
                                <option key={c.id} value={c.id}>{c.title}</option>
                            ))}
                        </select>
                    </div>
                )}

                {itemType === 'BATCH' && (
                    <div className="space-y-6">
                        <div className="space-y-1.5">
                            <label className="block text-[10px] font-black uppercase text-slate-500 ml-1 text-rose-500">A. Select Live Course</label>
                            <select
                                required
                                value={selectedCourseForBatch}
                                onChange={(e) => {
                                    setSelectedCourseForBatch(e.target.value);
                                    setFormData({...formData, batch: ''});
                                }}
                                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-black focus:ring-4 focus:ring-rose-500/5 focus:border-rose-500 transition-all outline-none cursor-pointer"
                            >
                                <option value="">-- Choose a live course catalog --</option>
                                {liveCourses.map(c => (
                                    <option key={c.id} value={c.id}>{c.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className={`space-y-1.5 transition-all duration-500 ${!selectedCourseForBatch ? 'opacity-30 grayscale pointer-events-none' : 'opacity-100'}`}>
                            <label className="block text-[10px] font-black uppercase text-slate-500 ml-1 text-rose-500">B. Select Active Batch</label>
                            <select
                                required
                                value={formData.batch}
                                onChange={(e) => setFormData({...formData, batch: e.target.value})}
                                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-black focus:ring-4 focus:ring-rose-500/5 focus:border-rose-500 transition-all outline-none cursor-pointer"
                            >
                                <option value="">{selectedCourseForBatch ? '-- Choose from active batches --' : 'Waiting for course selection...'}</option>
                                {filteredBatches.map(b => (
                                    <option key={b.id} value={b.id}>{b.name} (Starts: {b.start_date})</option>
                                ))}
                                {selectedCourseForBatch && filteredBatches.length === 0 && (
                                    <option disabled>No active batches found for this course</option>
                                )}
                            </select>
                        </div>
                    </div>
                )}

                {itemType === 'BOOK' && (
                    <div className="space-y-6">
                        <div className="space-y-1.5">
                            <label className="block text-[10px] font-black uppercase text-slate-500 ml-1 text-emerald-600">Product Type Filter</label>
                            <select
                                value={selectedBookType}
                                onChange={(e) => {
                                    setSelectedBookType(e.target.value as any);
                                    setFormData({...formData, book: ''});
                                }}
                                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-black focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all outline-none cursor-pointer"
                            >
                                <option value="">Show All Products</option>
                                <option value="DIGITAL">Digital (E-Book)</option>
                                <option value="PHYSICAL">Physical (Hardcopy)</option>
                            </select>
                        </div>
                        <div className="space-y-1.5 animate-in fade-in">
                            <label className="block text-[10px] font-black uppercase text-slate-500 ml-1 text-emerald-600">Choose Book/Resource</label>
                            <select
                                required
                                value={formData.book}
                                onChange={(e) => setFormData({...formData, book: e.target.value})}
                                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-black focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all outline-none cursor-pointer"
                            >
                                <option value="">-- Choose from inventory --</option>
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
            <div className="p-8 bg-slate-900 rounded-[2.5rem] shadow-2xl flex flex-col gap-4">
                <button
                    type="submit"
                    disabled={isLoading || !formData.user || (itemType === 'BATCH' && !formData.batch) || (itemType === 'COURSE' && !formData.course) || (itemType === 'BOOK' && !formData.book)}
                    className="w-full py-5 bg-white text-slate-900 rounded-[1.5rem] text-sm font-black uppercase tracking-widest hover:bg-blue-400 hover:text-white transition-all shadow-xl disabled:grayscale disabled:opacity-30 active:scale-[0.98] group flex items-center justify-center gap-3"
                >
                    {isLoading ? (
                        <>
                            <div className="w-4 h-4 border-2 border-slate-900/20 border-t-slate-900 rounded-full animate-spin" />
                            <span>PROCESSING...</span>
                        </>
                    ) : (
                        <>
                            <CheckCircle2 size={20} className="text-emerald-500 group-hover:text-white transition-colors"/>
                            <span>GRANT ACCESS NOW</span>
                        </>
                    )}
                </button>
                <div className="text-center">
                    <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.2em]">Instant License Activation</p>
                    <p className="text-[9px] text-white/20 font-medium italic mt-1 leading-tight">Student will receive an automated email notification<br/>upon successful enrollment.</p>
                </div>
            </div>
        </form>
    );
};
