import { Menu, X, GraduationCap, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';
import MobileAccordion from './MobileAccordion';

interface Props {
  open: boolean;
  setOpen: (v: boolean) => void;
  isAuthenticated: boolean;
  user: any;
  onLogout: () => void;
}

const MobileNav = ({ open, setOpen, isAuthenticated, user, onLogout }: Props) => {
  const closeAll = () => setOpen(false);

  return (
    <>
      {/* Toggle */}
      <div className="flex lg:hidden items-center">
        {isAuthenticated && (
          <div className="mr-4 w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-bold">
            {user?.firstName?.[0]}
          </div>
        )}

        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Overlay */}
      {open && (
        <div className="lg:hidden fixed inset-0 top-20 z-40 bg-white overflow-y-auto border-t pb-20 animate-in slide-in-from-top-5 duration-300">
          <div className="p-4 space-y-2">

            <Link
              to={ROUTES.HOME}
              onClick={closeAll}
              className="block px-4 py-3 text-base font-medium rounded-lg hover:bg-gray-50"
            >
              Home
            </Link>

            {/* Courses */}
            <MobileAccordion title="Courses" icon={GraduationCap}>
              <Link
                to={ROUTES.LIVE_COURSES}
                onClick={closeAll}
                className="block pl-11 pr-4 py-2.5 text-sm text-gray-600 hover:text-primary-600"
              >
                Live Classes
              </Link>

              <Link
                to={ROUTES.COURSES}
                onClick={closeAll}
                className="block pl-11 pr-4 py-2.5 text-sm text-gray-600 hover:text-primary-600"
              >
                Recorded Sessions
              </Link>
            </MobileAccordion>

            {/* Services */}
            <MobileAccordion title="Other Services" icon={Briefcase}>
              <div className="space-y-1 pt-1 pb-2">
                <div className="px-4 py-1 text-xs font-bold text-gray-400 uppercase">
                  Academic
                </div>

                <Link to={ROUTES.STUDY_ABROAD} onClick={closeAll} className="block pl-8 pr-4 py-2 text-sm text-gray-600 hover:text-primary-600">
                  Study Abroad
                </Link>

                <Link to={ROUTES.RESEARCH} onClick={closeAll} className="block pl-8 pr-4 py-2 text-sm text-gray-600 hover:text-primary-600">
                  Research & Publications
                </Link>

                <div className="px-4 py-1 mt-2 text-xs font-bold text-gray-400 uppercase">
                  Career
                </div>

                {[
                  { label: 'CV / Resume', path: ROUTES.CV },
                  { label: 'Cover Letter', path: ROUTES.COVER_LETTER },
                  { label: 'SOP', path: ROUTES.SOP },
                  { label: 'Video Resume', path: ROUTES.VIDEO_RESUME },
                  { label: 'Portfolio', path: ROUTES.PORTFOLIO },
                ].map(item => (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={closeAll}
                    className="block pl-8 pr-4 py-2 text-sm text-gray-600 hover:text-primary-600"
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="px-4 py-2 mt-2">
                  <Link
                    to={ROUTES.CONSULTANCY}
                    onClick={closeAll}
                    className="block w-full text-center py-2 bg-primary-50 text-primary-700 rounded-lg text-sm font-medium"
                  >
                    Book Consultancy
                  </Link>
                </div>
              </div>
            </MobileAccordion>

            <Link
              to={ROUTES.EBOOKS}
              onClick={closeAll}
              className="block px-4 py-3 text-base font-medium rounded-lg hover:bg-gray-50"
            >
              E-Books
            </Link>

            {/* Auth */}
            <div className="border-t mt-4 pt-4">
              {isAuthenticated ? (
                <>
                  <Link to={ROUTES.DASHBOARD} onClick={closeAll} className="block px-4 py-3 rounded-lg hover:bg-gray-50">
                    Dashboard
                  </Link>
                  <Link to={ROUTES.PROFILE} onClick={closeAll} className="block px-4 py-3 rounded-lg hover:bg-gray-50">
                    Profile
                  </Link>
                  <button
                    onClick={onLogout}
                    className="w-full text-left px-4 py-3 text-red-600 rounded-lg hover:bg-red-50"
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <div className="space-y-3 px-4">
                  <Link
                    to={ROUTES.LOGIN}
                    onClick={closeAll}
                    className="block w-full text-center py-3 border rounded-xl"
                  >
                    Log In
                  </Link>
                  <Link
                    to={ROUTES.REGISTER}
                    onClick={closeAll}
                    className="block w-full text-center py-3 bg-primary-600 text-white rounded-xl shadow"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default MobileNav;
