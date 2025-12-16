import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ReactNode, ElementType } from 'react';

interface Props {
  title: string;
  icon?: ElementType;
  children: ReactNode;
}

const MobileAccordion = ({ title, icon: Icon, children }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`
        rounded-lg transition-colors
        ${isOpen ? 'bg-slate-50 dark:bg-slate-900' : ''}
      `}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          w-full flex items-center justify-between
          px-4 py-3
          text-base font-medium
          text-slate-900 dark:text-slate-100
          hover:bg-slate-100 dark:hover:bg-slate-800
          rounded-lg
          transition-colors
        "
      >
        <span className="flex items-center gap-3">
          {Icon && (
            <Icon className="w-5 h-5 text-slate-400 dark:text-slate-500" />
          )}
          {title}
        </span>

        <ChevronDown
          className={`
            w-5 h-5
            text-slate-400 dark:text-slate-500
            transition-transform
            ${isOpen ? 'rotate-180' : ''}
          `}
        />
      </button>

      {isOpen && (
        <div className="pb-2 pt-1">
          {children}
        </div>
      )}
    </div>
  );
};

export default MobileAccordion;
