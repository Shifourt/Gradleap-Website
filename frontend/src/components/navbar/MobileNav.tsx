import { Menu, X, GraduationCap, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';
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
          <div className="
            mr-4 w-8 h-8 rounded-full
            bg-primary-100 dark:bg-primary/20
            text-primary-700 dark:text-primary
            flex items-center justify-center
            text-sm font-bold
          ">
            {user?.firstName?.[0]}
          </div>
        )}

        <button
          onClick={() => setOpen(!open)}
          className="
            p-2 rounded-lg
            text-slate-700 dark:text-slate-300
            hover:bg-slate-100 dark:hover:bg-slate-800
            transition-colors
          "
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Overlay */}
      {open && (
        <div className="
          lg:hidden fixed inset-0 top-20 z-40
          bg-white dark:bg-slate-950
          border-t border-default
          overflow-y-auto pb-20
          animate-in slide-in-from-top-5 duration-300
        ">
          <div className="p-4 space-y-2">

            {/* Home */}
            <Link
              to={ROUTES.HOME}
              onClick={closeAll}
              className="
                block px-4 py-3 rounded-lg
                text-base font-medium
                text-slate-900 dark:text-slate-100
                hover:bg-slate-50 dark:hover:bg-slate-800
              "
            >
              Home
            </Link>

            {/* Courses */}
            <MobileAccordion title="Courses" icon={GraduationCap}>
              <Link
                to={ROUTES.SHOP}
                onClick={closeAll}
                className="
                  block pl-11 pr-4 py-2.5 text-sm
                  text-slate-600 dark:text-slate-400
                  hover:text-primary
                "
              >
                Live Classes
              </Link>

              <Link
                to={ROUTES.SHOP}
                onClick={closeAll}
                className="
                  block pl-11 pr-4 py-2.5 text-sm
                  text-slate-600 dark:text-slate-400
                  hover:text-primary
                "
              >
                Recorded Sessions
              </Link>
            </MobileAccordion>


            {/* Services */}
            <MobileAccordion title="Services" icon={Briefcase}>
              <div className="space-y-1 pt-1 pb-2">

                <Link to={ROUTES.STUDY_ABROAD} onClick={closeAll} className="block pl-8 pr-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-primary">
                  Study Abroad Guidance
                </Link>

                <Link to={ROUTES.RESEARCH} onClick={closeAll} className="block pl-8 pr-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-primary">
                  Research & Publication
                </Link>

                <Link to={ROUTES.CORPORATE_TRAINING} onClick={closeAll} className="block pl-8 pr-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-primary">
                  Corporate Training
                </Link>

                {[
                  { label: 'CV Writing', path: ROUTES.CV_SERVICE },
                  { label: 'SOP & Statements', path: ROUTES.SOP_SERVICE },
                  { label: 'Job Placement', path: ROUTES.JOBPLACEMENT },
                ].map(item => (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={closeAll}
                    className="
                      block pl-8 pr-4 py-2 text-sm
                      text-slate-600 dark:text-slate-400
                      hover:text-primary
                    "
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="px-4 py-2 mt-2">
                  <Link
                    to={ROUTES.CONSULTANCY}
                    onClick={closeAll}
                    className="
                      block w-full text-center py-2 rounded-lg
                      bg-primary/10 dark:bg-primary/20
                      text-primary font-medium text-sm
                      hover:bg-primary/20
                    "
                  >
                    Consultancy
                  </Link>
                </div>
              </div>
            </MobileAccordion>

            {/* Jobs */}
            <Link
              to={ROUTES.JOBPLACEMENT}
              onClick={closeAll}
              className="
                block px-4 py-3 rounded-lg
                text-base font-medium
                text-slate-900 dark:text-slate-100
                hover:bg-slate-50 dark:hover:bg-slate-800
              "
            >
              Jobs
            </Link>

            {/* E-Books */}
            <Link
              to={ROUTES.SHOP + "?type=books"}
              onClick={closeAll}
              className="
                block px-4 py-3 rounded-lg
                text-base font-medium
                text-slate-900 dark:text-slate-100
                hover:bg-slate-50 dark:hover:bg-slate-800
              "
            >
              Books
            </Link>

            {/* Auth */}
            <div className="border-t border-default mt-4 pt-4">
              {isAuthenticated ? (
                <>
                  <Link to={ROUTES.DASHBOARD} onClick={closeAll} className="block px-4 py-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800">
                    Dashboard
                  </Link>
                  <Link to={ROUTES.PROFILE} onClick={closeAll} className="block px-4 py-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800">
                    Profile
                  </Link>
                  <Link to="/dashboard/support" onClick={closeAll} className="block px-4 py-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800">
                    Support
                  </Link>
                  <button
                    onClick={onLogout}
                    className="
                      w-full text-left px-4 py-3 rounded-lg
                      text-red-600 dark:text-red-400
                      hover:bg-red-50 dark:hover:bg-red-950/40
                    "
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <div className="space-y-3 px-4">
                  <Link
                    to={ROUTES.LOGIN}
                    onClick={closeAll}
                    className="block w-full text-center py-3 rounded-xl border border-default"
                  >
                    Log In
                  </Link>
                  <Link
                    to={ROUTES.REGISTER}
                    onClick={closeAll}
                    className="block w-full text-center py-3 rounded-xl bg-primary text-white shadow"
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
