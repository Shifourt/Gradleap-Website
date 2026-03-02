import React from 'react';
import type { ReactNode, ElementType } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  to: string;
  icon?: ElementType;
  children: ReactNode;
  className?: string;
}

const DropdownItem: React.FC<Props> = ({
  to,
  icon: Icon,
  children,
  className = '',
}) => {
  return (
    <Link
      to={to}
      className={`
        flex items-center gap-3 px-4 py-2.5 rounded-lg
        text-sm font-medium text-muted
        hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800
        transition-colors
        ${className}
      `}
    >
      {Icon && (
        <Icon className="w-4 h-4 opacity-70 shrink-0 transition-colors" />
      )}

      <span>{children}</span>
    </Link>
  );
};

export default DropdownItem;
