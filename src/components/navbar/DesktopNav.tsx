import { ChevronDown, Video, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';
import DropdownItem from './DropdownItem';
import ServicesMegaMenu from './ServicesMegaMenu';
import { recordedCourses, liveCourses } from '../../utils/courseHelpers';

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
        <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-600 hover:text-primary-600 rounded-full hover:bg-gray-50">
          Courses
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              active === 'courses' ? 'rotate-180' : ''
            }`}
          />
        </button>

        {active === 'courses' && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[720px]
            bg-white rounded-2xl shadow-xl ring-1 ring-black/5 border border-gray-100
            overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
          >
            <div className="grid grid-cols-12 divide-x divide-gray-100">

              {/* LIVE COURSES */}
              <div className="col-span-6 p-6 bg-gray-50/50">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Video className="w-3 h-3" />
                  Live Courses
                </h4>

                <Link
                  to={ROUTES.LIVE_COURSES}
                  className="inline-flex items-center text-sm font-semibold text-primary-600 hover:text-primary-700 mb-3"
                >
                  View all live courses →
                </Link>

                <div className="space-y-2">
                  {liveCourses.slice(0, 5).map(course => (
                    <DropdownItem
                      key={course.id}
                      to={ROUTES.LIVE_COURSE_DETAILS(course.id)}
                      className="block p-3 rounded-xl bg-white border border-gray-200 shadow-sm
                        hover:border-primary-200 hover:shadow-md transition-all"
                    >
                      {course.title}
                    </DropdownItem>
                  ))}
                </div>
              </div>

              {/* RECORDED COURSES */}
              <div className="col-span-6 p-6">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <BookOpen className="w-3 h-3" />
                  Recorded Courses
                </h4>

                <Link
                  to={ROUTES.COURSES}
                  className="inline-flex items-center text-sm font-semibold text-primary-600 hover:text-primary-700 mb-3"
                >
                  View all recorded courses →
                </Link>

                <div className="space-y-2">
                  {recordedCourses.slice(0, 5).map(course => (
                    <DropdownItem
                      key={course.id}
                      to={ROUTES.COURSE_DETAILS(course.id)}
                      className="block p-3 rounded-xl bg-white border border-gray-200 shadow-sm
                        hover:border-primary-200 hover:shadow-md transition-all"
                    >
                      {course.title}
                    </DropdownItem>
                  ))}
                </div>
              </div>

            </div>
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
