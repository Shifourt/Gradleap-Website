import React from 'react'
import { ChevronDown, Video, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';
import DropdownItem from './DropdownItem';
import ServicesMegaMenu from './ServicesMegaMenu';
import { recordedCourses, liveCourses } from '../../utils/courseHelpers';

interface DesktopNavProps {
  active: string | null;
  setActive: (value: string | null) => void;
}

const DesktopNav: React.FC<DesktopNavProps> = ({ active, setActive }) => {
  return (
    <div className="hidden md:flex items-center gap-2">

      {/* Home */}
      <Link
        to={ROUTES.HOME}
        className="px-4 py-2 text-sm font-medium text-muted hover:text-primary rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        Home
      </Link>

      {/* Courses */}
      <div
        className="relative"
        onMouseEnter={() => setActive('courses')}
        onMouseLeave={() => setActive(null)}
      >
        <button
          className="flex items-center gap-1 px-4 py-2 text-sm font-medium
                     text-muted hover:text-primary rounded-full
                     hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          Courses
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              active === 'courses' ? 'rotate-180' : ''
            }`}
          />
        </button>

        {active === 'courses' && (
          <div
            className="absolute mt-0.5 top-full left-1/2 -translate-x-1/2 w-[720px]
                       bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-xl
                       border border-default overflow-hidden
                       animate-in fade-in slide-in-from-top-2 duration-200 shadow-2xl shadow-black/25"
          >
            <div className="grid grid-cols-12 divide-x divide-slate-200 dark:divide-slate-800">

              {/* LIVE COURSES */}
              <div className="col-span-6 p-6 bg-slate-50/70 dark:bg-slate-900/40">
                <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Video className="w-3 h-3" />
                  Live Courses
                </h4>

                <Link
                  to={ROUTES.LIVE_COURSES}
                  className="inline-flex items-center text-sm font-semibold
                             text-primary hover:text-secondary mb-3 transition-colors"
                >
                  View all live courses →
                </Link>

                <div className="space-y-2">
                  {liveCourses.slice(0, 5).map(course => (
                    <DropdownItem
                      key={course.id}
                      to={ROUTES.LIVE_COURSE_DETAILS(course.slug)}
                      className="block p-3 rounded-xl bg-white dark:bg-slate-900
                                 border border-default shadow-sm
                                 hover:border-primary/40 hover:shadow-md
                                 transition-all"
                    >
                      {course.title}
                    </DropdownItem>
                  ))}
                </div>
              </div>

              {/* RECORDED COURSES */}
              <div className="col-span-6 p-6">
                <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
                  <BookOpen className="w-3 h-3" />
                  Recorded Courses
                </h4>

                <Link
                  to={ROUTES.COURSES}
                  className="inline-flex items-center text-sm font-semibold
                             text-primary hover:text-secondary mb-3 transition-colors"
                >
                  View all recorded courses →
                </Link>

              <div className="space-y-2">
                {recordedCourses.slice(0, 5).map(course => (
                  <DropdownItem
                    key={course.id}
                    to={ROUTES.COURSE_DETAILS(course.slug)}
                    className="
                      block p-3 rounded-xl
                      bg-white dark:bg-slate-900
                      border border-default shadow-sm
                      hover:border-primary/40 hover:shadow-md
                      transition-all
                    "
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
        className="relative"
        onMouseEnter={() => setActive('services')}
        onMouseLeave={() => setActive(null)}
      >
        <button
          className="flex items-center gap-1 px-4 py-2 text-sm font-medium
                     text-muted hover:text-primary rounded-full
                     hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          Other Services
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              active === 'services' ? 'rotate-180' : ''
            }`}
          />
        </button>

        {active === 'services' && (
          <ServicesMegaMenu onClose={() => setActive(null)} />
        )}
      </div>

      {/* E-books */}
      <Link
        to={ROUTES.EBOOKS}
        className="px-4 py-2 text-sm font-medium text-muted
                   hover:text-primary rounded-full
                   hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        E-Books
      </Link>
    </div>
  );
};

export default DesktopNav;
