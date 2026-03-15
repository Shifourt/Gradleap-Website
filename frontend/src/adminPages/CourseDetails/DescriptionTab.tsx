import React from 'react';
import { Edit } from 'lucide-react';
import { Course } from '../../utils/adminTypes';

interface DescriptionTabProps {
    course: Course;
}

export const DescriptionTab: React.FC<DescriptionTabProps> = ({ course }) => {
    return (
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
                <div>
                    <h3 className="text-xl font-black text-slate-900">Course Description</h3>
                    <p className="text-sm text-slate-500">How students will see your course overview</p>
                </div>
                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-all"><Edit className="w-5 h-5" /></button>
            </div>

            <div className="prose prose-slate max-w-none">
                <h4 className="text-slate-900 font-bold uppercase tracking-tight text-sm mb-3">About this course</h4>
                <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {course.description || "No description provided yet. Use the edit button to add a comprehensive description of the course content and learning goals."}
                </p>
            </div>

            <div className="mt-12">
                <h4 className="text-slate-900 font-bold uppercase tracking-tight text-sm mb-4">Course Short Description</h4>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-slate-700 text-sm leading-relaxed">
                    {course.short_description || "No short description provided."}
                </div>
            </div>
        </div>
    );
};
