import React from "react";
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
      className={`flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition ${className}`}
    >
      {Icon && <Icon className="w-4 h-4 opacity-70" />}
      <span className="font-medium">{children}</span>
    </Link>
  );
};

export default DropdownItem;
