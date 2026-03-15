import React from 'react';
import { Plus, Filter, Search } from 'lucide-react';
import { cn } from '../utils/cn';

interface ManagementLayoutProps {
  title: string;
  description: string;
  onAdd?: () => void;
  addButtonText?: string;
  children: React.ReactNode;
  searchPlaceholder?: string;
  filters?: React.ReactNode;
}

export const ManagementLayout = ({
  title,
  description,
  onAdd,
  addButtonText = 'Add New',
  children,
  searchPlaceholder = 'Search...',
  filters
}: ManagementLayoutProps) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{title}</h1>
          <p className="text-slate-500 mt-1 text-sm">{description}</p>
        </div>
        {onAdd && (
          <button 
            onClick={onAdd}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/20"
          >
            <Plus className="w-4 h-4" />
            {addButtonText}
          </button>
        )}
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder={searchPlaceholder} 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
        </div>
        {filters && (
          <div className="flex items-center gap-2 w-full md:w-auto">
            {filters}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {children}
      </div>
    </div>
  );
};
