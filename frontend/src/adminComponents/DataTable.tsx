import React from 'react';
import { cn } from '../utils/cn';

interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (item: T) => void;
  className?: string;
  // Selection Props
  selectedIds?: Set<string | number>;
  onSelectionChange?: (ids: Set<string | number>) => void;
}

export function DataTable<T extends { id: string | number }>({
  columns,
  data,
  onRowClick,
  className,
  selectedIds,
  onSelectionChange
}: DataTableProps<T>) {
  const isAllSelected = data.length > 0 && selectedIds?.size === data.length;
  
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!onSelectionChange) return;
    if (e.target.checked) {
      onSelectionChange(new Set(data.map(item => item.id)));
    } else {
      onSelectionChange(new Set());
    }
  };

  const handleSelectItem = (e: React.MouseEvent, id: string | number) => {
    e.stopPropagation();
    if (!onSelectionChange || !selectedIds) return;
    const newSelection = new Set(selectedIds);
    if (newSelection.has(id)) {
      newSelection.delete(id);
    } else {
      newSelection.add(id);
    }
    onSelectionChange(newSelection);
  };

  return (
    <div className={cn("overflow-x-auto rounded-xl border border-slate-100 bg-white no-scrollbar md:custom-scrollbar shadow-sm", className)}>
      <table className="w-full text-left border-collapse min-w-max md:min-w-full">
        <thead className="bg-slate-50/50 border-b border-slate-100">
          <tr>
            {onSelectionChange && (
              <th className="px-3 py-2 w-8">
                <input 
                  type="checkbox" 
                  checked={isAllSelected}
                  onChange={handleSelectAll}
                  className="w-3.5 h-3.5 rounded border-slate-300 text-blue-600 focus:ring-0 cursor-pointer" 
                />
              </th>
            )}
            {columns.map((col, idx) => (
              <th
                key={idx}
                className={cn(
                  "px-3 md:px-4 py-2 text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-wider",
                  col.className
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {Array.isArray(data) && data.map((item) => (
            <tr
              key={item.id}
              onClick={() => onRowClick?.(item)}
              className={cn(
                "hover:bg-blue-50/40 transition-colors duration-100",
                onRowClick && "cursor-pointer active:bg-blue-50",
                selectedIds?.has(item.id) && "bg-blue-50/60"
              )}
            >
              {onSelectionChange && (
                <td className="px-3 py-2 w-8">
                  <input 
                    type="checkbox" 
                    checked={selectedIds?.has(item.id)}
                    onClick={(e) => handleSelectItem(e, item.id)}
                    onChange={() => {}} // Controlled by onClick to prevent propagation issues
                    className="w-3.5 h-3.5 rounded border-slate-300 text-blue-600 focus:ring-0 cursor-pointer" 
                  />
                </td>
              )}
              {columns.map((col, idx) => (
                <td
                  key={idx}
                  className={cn("px-3 md:px-4 py-2 text-[11px] md:text-xs font-bold text-slate-600 truncate max-w-[150px] md:max-w-none", col.className)}
                >
                  {typeof col.accessor === 'function'
                    ? col.accessor(item)
                    : (item[col.accessor] as React.ReactNode)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length === 0 && (
        <div className="py-12 text-center text-slate-400 bg-white">
          No data available
        </div>
      )}
    </div>
  );
}
