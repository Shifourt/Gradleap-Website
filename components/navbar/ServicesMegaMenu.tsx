import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Video,
  Globe,
  FileText,
  Briefcase,
  PenTool,
  Library
} from 'lucide-react';
import { ROUTES } from '../../utils/constants';

const ServicesMegaMenu = ({ onClose }: { onClose: () => void }) => {
  return (
        <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] mt-1 bg-white rounded-2xl shadow-xl ring-1 ring-black/5 border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-12 divide-x divide-gray-100">
            
            {/* Column 1: Academic Services */}
            <div className="col-span-4 p-6 bg-gray-50/50">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Globe className="w-3 h-3" /> Academic & Research
              </h4>
              <div className="space-y-2">
                <Link to={ROUTES.STUDY_ABROAD} onClick={onClose} className="block group">
                  <div className="p-3 rounded-xl bg-white border border-gray-200 shadow-sm group-hover:border-primary-200 group-hover:shadow-md transition-all">
                    <div className="font-semibold text-gray-900 group-hover:text-primary-600 mb-1">Study Abroad</div>
                    <div className="text-xs text-gray-500 leading-relaxed">End-to-end guidance for international education.</div>
                  </div>
                </Link>
                <Link to={ROUTES.RESEARCH} onClick={onClose} className="block group">
                  <div className="p-3 rounded-xl bg-white border border-gray-200 shadow-sm group-hover:border-primary-200 group-hover:shadow-md transition-all">
                    <div className="font-semibold text-gray-900 group-hover:text-primary-600 mb-1">Research & Publications</div>
                    <div className="text-xs text-gray-500 leading-relaxed">Assistance with journals, theses, and papers.</div>
                  </div>
                </Link>
              </div>
            </div>
    
            {/* Column 2: Career Support */}
            <div className="col-span-4 p-6">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Briefcase className="w-3 h-3" /> Career Support
              </h4>
              <ul className="space-y-1">
                {[
                  { label: 'CV / Resume', to: ROUTES.CV, icon: FileText },
                  { label: 'Cover Letter', to: ROUTES.COVER_LETTER, icon: PenTool },
                  { label: 'SOP', to: ROUTES.SOP, icon: FileText },
                  { label: 'Video Resume', to: ROUTES.VIDEO_RESUME, icon: Video },
                  { label: 'Portfolio', to: ROUTES.PORTFOLIO, icon: Library },
                ].map((item) => (
                  <li key={item.label}>
                    <Link 
                      to={item.to} 
                      onClick={onClose}
                      className="flex items-center gap-3 p-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-primary-600 transition-colors"
                    >
                      <item.icon className="w-4 h-4 opacity-70" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
    
            {/* Column 3: Consultancy CTA */}
            <div className="col-span-4 p-6 bg-primary-50/50 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold text-primary-600 uppercase tracking-wider mb-3">
                  Premium Consultancy
                </h4>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  Need personalized guidance? Book a 1-on-1 session with our experts to map out your future.
                </p>
              </div>
              <Link
                to={ROUTES.CONSULTANCY}
                onClick={onClose}
                className="px-5 py-3 bg-primary text-white text-center rounded-xl font-semibold hover:bg-secondary transition-all shadow-lg shadow-primary/30"
              >
                Book a Session
              </Link>
            </div>
          </div>
        </div>
  );
};

export default ServicesMegaMenu;
