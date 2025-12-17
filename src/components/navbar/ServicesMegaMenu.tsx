import React from 'react';
import {
  Video,
  Globe,
  FileText,
  Briefcase,
  PenTool,
  Library,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../routes/routes';

const ServicesMegaMenu = ({ onClose }: { onClose: () => void }) => {
  return (
    <div
      className="
        absolute top-full mt-0.5 left-1/2 -translate-x-1/2 w-[800px]
        bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl
        rounded-2xl
        border border-default
        overflow-hidden
        animate-in fade-in slide-in-from-top-2 duration-200 shadow-2xl shadow-black/25
      "
    >
      <div className="grid grid-cols-12 divide-x divide-slate-200 dark:divide-slate-800">

        {/* ===================== */}
        {/* Academic & Research   */}
        {/* ===================== */}
        <div className="col-span-4 p-6 bg-slate-50/70 dark:bg-slate-900/40">
          <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
            <Globe className="w-3 h-3" />
            Academic & Research
          </h4>

          <div className="space-y-3">
            <Link to={ROUTES.STUDY_ABROAD} onClick={onClose} className="group block">
              <div
                className="
                  p-3 rounded-xl bg-white dark:bg-slate-900
                  border border-default shadow-sm
                  group-hover:border-primary/40 group-hover:shadow-md
                  transition-all
                "
              >
                <div className="font-semibold text-gray-900 dark:text-slate-100 group-hover:text-primary mb-1">
                  Study Abroad
                </div>
                <div className="text-xs text-muted leading-relaxed">
                  End-to-end guidance for international education.
                </div>
              </div>
            </Link>

            <Link to={ROUTES.RESEARCH} onClick={onClose} className="group block">
              <div
                className="
                  p-3 rounded-xl bg-white dark:bg-slate-900
                  border border-default shadow-sm
                  group-hover:border-primary/40 group-hover:shadow-md
                  transition-all
                "
              >
                <div className="font-semibold text-gray-900 dark:text-slate-100 group-hover:text-primary mb-1">
                  Research & Publications
                </div>
                <div className="text-xs text-muted leading-relaxed">
                  Assistance with journals, theses, and papers.
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* ===================== */}
        {/* Career Support        */}
        {/* ===================== */}
        <div className="col-span-4 p-6">
          <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
            <Briefcase className="w-3 h-3" />
            Career Support
          </h4>

          <ul className="space-y-1">
            {[
              { label: 'CV / Resume', to: ROUTES.CV_SERVICE, icon: FileText },
              { label: 'Cover Letter', to: ROUTES.COVER_LETTER_SERVICE, icon: PenTool },
              { label: 'SOP', to: ROUTES.SOP_SERVICE, icon: FileText },
              { label: 'Video Resume', to: ROUTES.VIDEO_RESUME_SERVICE, icon: Video },
              { label: 'Portfolio', to: ROUTES.PORTFOLIO_SERVICE, icon: Library },
            ].map(item => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  onClick={onClose}
                  className="
                    flex items-center gap-3 px-3 py-2 rounded-lg
                    text-sm font-medium text-muted
                    hover:bg-slate-100 dark:hover:bg-slate-800
                    hover:text-primary
                    transition-colors
                  "
                >
                  <item.icon className="w-4 h-4 opacity-70" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ===================== */}
        {/* Consultancy CTA       */}
        {/* ===================== */}
        <div className="col-span-4 p-6 bg-primary/5 dark:bg-primary/10 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-3">
              Premium Consultancy
            </h4>
            <p className="text-sm text-muted mb-4 leading-relaxed">
              Need personalized guidance? Book a 1-on-1 session with our experts
              to map out your future.
            </p>
          </div>

          <Link
            to={ROUTES.CONSULTANCY}
            onClick={onClose}
            className="
              btn-primary text-center
              shadow-lg shadow-primary/30
            "
          >
            Book a Session
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServicesMegaMenu;
