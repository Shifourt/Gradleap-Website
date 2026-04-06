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
}

export function DataTable<T extends { id: string | number }>({
  columns,
  data,
  onRowClick,
  className
}: DataTableProps<T>) {
  return (
    <div className={cn("overflow-x-auto rounded-xl border border-slate-100 bg-white no-scrollbar md:custom-scrollbar shadow-sm", className)}>
      <table className="w-full text-left border-collapse min-w-max md:min-w-full">
        <thead className="bg-slate-50 border-b border-slate-100">
          <tr>
            {columns.map((col, idx) => (
              <th
                key={idx}
                className={cn(
                  "px-4 md:px-6 py-4 text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-[0.2em]",
                  col.className
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {Array.isArray(data) && data.map((item) => (
            <tr
              key={item.id}
              onClick={() => onRowClick?.(item)}
              className={cn(
                "hover:bg-blue-50/30 transition-all duration-200",
                onRowClick && "cursor-pointer active:bg-blue-50"
              )}
            >
              {columns.map((col, idx) => (
                <td
                  key={idx}
                  className={cn("px-4 md:px-6 py-4 text-xs md:text-sm font-bold text-slate-600 truncate max-w-[200px] md:max-w-none", col.className)}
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
