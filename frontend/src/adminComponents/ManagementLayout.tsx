import React from 'react';
import { Plus, Filter, Search, Download } from 'lucide-react';
import { cn } from '../utils/cn';

interface ManagementLayoutProps {
  title: string;
  description: string;
  onAdd?: () => void;
  addButtonText?: string;
  children: React.ReactNode;
  searchPlaceholder?: string;
  onSearch?: (term: string) => void;
  searchValue?: string;
  filters?: React.ReactNode;
  bulkActions?: React.ReactNode;
}

export const ManagementLayout = ({
  title,
  description,
  onAdd,
  addButtonText = 'Add New',
  onDownload,
  children,
  searchPlaceholder = 'Search...',
  onSearch,
  searchValue,
  filters,
  bulkActions
}: ManagementLayoutProps & { onDownload?: () => void }) => {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h1>
          <p className="text-slate-500 mt-0.5 text-xs">{description}</p>
        </div>
        <div className="flex items-center gap-2">
          {onDownload && (
            <button 
              onClick={onDownload}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-all shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              Download List
            </button>
          )}
          {onAdd && (
            <button 
              onClick={onAdd}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-all shadow-md shadow-blue-900/10"
            >
              <Plus className="w-3.5 h-3.5" />
              {addButtonText}
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {/* Bulk Action Bar */}
        {bulkActions && (
          <div className="flex items-center gap-3 px-4 py-2 bg-slate-900 rounded-lg text-white shadow-lg shadow-black/10 animate-in slide-in-from-top-2">
            <div className="flex-1 flex items-center gap-4">
              {bulkActions}
            </div>
          </div>
        )}

        <div className="bg-white p-2 text-xs rounded-xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-3 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input 
              type="text" 
              placeholder={searchPlaceholder} 
              value={searchValue}
              onChange={(e) => onSearch?.(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border-none rounded-lg text-xs focus:ring-1 focus:ring-blue-500/20 transition-all font-medium"
            />
          </div>
          {filters && (
            <div className="flex items-center gap-2 w-full md:w-auto">
              {filters}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        {children}
      </div>
    </div>
  );
};
