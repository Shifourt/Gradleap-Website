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
    <div className={`rounded-lg transition-colors ${isOpen ? 'bg-gray-50' : ''}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 text-base font-medium text-gray-900"
      >
        <span className="flex items-center gap-3">
          {Icon && <Icon className="w-5 h-5 text-gray-400" />}
          {title}
        </span>

        <ChevronDown
          className={`w-5 h-5 text-gray-400 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && <div className="pb-2">{children}</div>}
    </div>
  );
};

export default MobileAccordion;
