import { ChevronDown, Video, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';
import DropdownItem from './DropdownItem';
import ServicesMegaMenu from './ServicesMegaMenu';

const DesktopNav = ({ active, setActive }: any) => {
  return (
    <div className="hidden md:flex items-center gap-2">

      <Link to={ROUTES.HOME} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-primary-600 rounded-full hover:bg-gray-50 transition-colors">Home</Link>

      {/* Courses */}
      <div
        className="relative"
        onMouseEnter={() => setActive('courses')}
        onMouseLeave={() => setActive(null)}
      >
        <button className="nav-button flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-600 hover:text-primary-600 rounded-full hover:bg-gray-50 transition-colors">
          Courses <ChevronDown className={`w-4 h-4 ${active === 'courses' && 'rotate-180'}`} />
        </button>

        {active === 'courses' && (
          <div className="dropdown absolute top-full left-0 w-56 bg-white rounded-xl shadow-xl ring-1 ring-black/5 border border-gray-100 overflow-hidden p-2 transition">
            <DropdownItem to={ROUTES.LIVE_COURSES} icon={Video}>Live Classes</DropdownItem>
            <DropdownItem to={ROUTES.COURSES} icon={BookOpen}>Recorded Courses</DropdownItem>
          </div>
        )}
      </div>

      {/* Services */}
      <div
        className="relative group"
        onMouseEnter={() => setActive('services')}
        onMouseLeave={() => setActive(null)}
      >
        <button className="nav-button flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-600 hover:text-primary-600 rounded-full hover:bg-gray-50 transition-colors">
          Other Services <ChevronDown className={`w-4 h-4 ${active === 'services' && 'rotate-180'}`} />
        </button>

        {active === 'services' && <ServicesMegaMenu onClose={() => setActive(null)} />}
      </div>

      <Link to={ROUTES.EBOOKS} className="nav-link px-4 py-2 text-sm font-medium text-gray-600 hover:text-primary-600 rounded-full hover:bg-gray-50 transition-colors">E-Books</Link>
    </div>
  );
};

export default DesktopNav;
