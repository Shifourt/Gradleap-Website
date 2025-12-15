import { Link } from 'react-router-dom';
import type { ReactNode, ElementType } from 'react';

interface Props {
  to: string;
  icon?: ElementType;
  children: ReactNode;
}

const DropdownItem = ({ to, icon: Icon, children }: Props) => {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition"
    >
      {Icon && <Icon className="w-4 h-4 opacity-70" />}
      <span className="font-medium">{children}</span>
    </Link>
  );
};

export default DropdownItem;
