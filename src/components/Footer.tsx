import React from 'react';
import { Link } from 'react-router-dom';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { ROUTES } from '../routes/routes';
import NavLogo from '../components/navbar/NavLogo';

const Footer: React.FC = () => {
  return (
    <footer className="section border-t border-default pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to={ROUTES.HOME} className="inline-flex items-center gap-2">
              <NavLogo />
            </Link>

            <p className="text-muted text-sm leading-relaxed">
              Empowering the next generation of tech leaders with advanced
              courses, research opportunities, and career support.
            </p>

            <div className="flex gap-4">
              <a 
                className="text-slate-400 hover:text-primary transition cursor-pointer" 
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                className="text-slate-400 hover:text-primary transition cursor-pointer" 
                href="https://www.linkedin.com/company/gradleap2020"
                target="_blank"
                rel="noopener noreferrer"
                >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                className="text-slate-400 hover:text-primary transition cursor-pointer" 
                href="https://www.instagram.com/gradleapbd?igsh=MW5xbjNnNXh4d3g3Zg=="
                target="_blank"
                rel="noopener noreferrer"
                >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                className="text-slate-400 hover:text-primary transition cursor-pointer" 
                href="https://www.facebook.com/share/17dM6AKV4L/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                className="text-slate-400 hover:text-primary transition cursor-pointer" 
                href="https://www.youtube.com/@GradLeap2024"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to={ROUTES.COURSES} className="text-muted hover:text-primary">
                  Browse Courses
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.LIVE_COURSES}
                  className="text-muted hover:text-primary"
                >
                  Live Workshops
                </Link>
              </li>
              <li>
                <Link to="/research" className="text-muted hover:text-primary">
                  Research & Publications
                </Link>
              </li>
              <li>
                <Link to="/study-abroad" className="text-muted hover:text-primary">
                  Study Abroad
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/consultation"
                  className="text-muted hover:text-primary"
                >
                  Free Consultation
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.CAREER_SUPPORT}
                  className="text-muted hover:text-primary"
                >
                  Career Services
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-muted hover:text-primary">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-muted">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>DIT Road, East Rampura, Rampura, Dhaka-1219</span>
              </li>
              <li className="flex items-center gap-3 text-muted">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>contact@gradleap.org</span>
              </li>
              <li className="flex items-center gap-3 text-muted">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+880 184 214 7978</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-default text-center text-sm text-slate-400">
          © {new Date().getFullYear()} GradLeap. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
