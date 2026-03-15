import React from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Users, BookOpen } from 'lucide-react';
import { Course, Module, Batch } from '../../utils/adminTypes';

interface CourseHeaderProps {
    course: Course & { modules: Module[], batches: Batch[] };
    handleDeleteCourse: () => void;
}

export const CourseHeader: React.FC<CourseHeaderProps> = ({ course, handleDeleteCourse }) => {
    return (
        <div className="space-y-6">
            {/* Breadcrumbs & Actions */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                    <Link to="/courses" className="text-slate-400 hover:text-blue-600 transition-colors">Courses</Link>
                    <span className="text-slate-300">/</span>
                    <span className="text-slate-900 font-medium">Course Details</span>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-blue-600 rounded-lg text-sm font-bold shadow-sm hover:bg-slate-50 transition-all">
                        <Edit className="w-4 h-4" /> Edit Course
                    </button>
                    <button onClick={handleDeleteCourse} className="flex items-center gap-2 px-4 py-2 bg-rose-50 border border-rose-100 text-rose-600 rounded-lg text-sm font-bold shadow-sm hover:bg-rose-100 transition-all">
                        <Trash2 className="w-4 h-4" /> Delete
                    </button>
                </div>
            </div>

            {/* Premium Header Card */}
            <div className="relative overflow-hidden bg-slate-900 rounded-3xl text-white shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-indigo-900/40 pointer-events-none"></div>
                <div className="relative p-8 flex flex-col md:flex-row gap-8 items-start">
                    {/* Course Thumbnail */}
                    <div className="w-full md:w-64 aspect-video rounded-2xl overflow-hidden border-4 border-white/10 shadow-lg shrink-0">
                        {typeof course.thumbnail === 'string' ? (
                            <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                                <BookOpen className="w-12 h-12 text-slate-700" />
                            </div>
                        )}
                    </div>

                    <div className="flex-1 space-y-4">
                        <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold tracking-wider uppercase border border-white/10">
                                {course.category_name}
                            </span>
                            <span className={`px-3 py-1 backdrop-blur-md rounded-full text-xs font-bold tracking-wider uppercase border ${course.course_type === 'LIVE' ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' : 'bg-blue-500/20 border-blue-500/50 text-blue-400'
                                }`}>
                                {course.course_type}
                            </span>
                            {course.is_featured && (
                                <span className="px-3 py-1 bg-amber-500 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-amber-500/20">
                                    Best Seller
                                </span>
                            )}
                        </div>
                        <h1 className="text-3xl md:text-4xl font-black tracking-tight leading-tight max-w-3xl">
                            {course.title}
                        </h1>
                        <div className="flex flex-wrap gap-6 items-center text-slate-300 text-sm font-medium">
                            <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-slate-400" />
                                <span>{course.instructor_name}</span>
                            </div>
                            <div className="flex items-center gap-2 text-emerald-400 font-bold">
                                ৳ {course.is_discounted ? course.discounted_price?.toLocaleString() : course.price.toLocaleString()}
                                {course.is_discounted && <span className="text-slate-500 line-through text-xs ml-2">৳ {course.price.toLocaleString()}</span>}
                            </div>
                        </div>

                        {/* Quick Stats Grid */}
                        <div className="flex gap-4 pt-4">
                            <div className="px-4 py-3 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm min-w-[100px]">
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">Modules</div>
                                <div className="text-xl font-bold">{course.modules?.length || 0}</div>
                            </div>
                            <div className="px-4 py-3 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm min-w-[100px]">
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">Lessons</div>
                                <div className="text-xl font-bold">{course.modules?.reduce((acc, mod) => acc + (mod.lessons?.length || 0), 0) || 0}</div>
                            </div>
                            <div className="px-4 py-3 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm min-w-[100px]">
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">Batches</div>
                                <div className="text-xl font-bold">{course.batches?.length || 0}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
