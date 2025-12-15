import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { ROUTES } from '../utils/constants';
import Logo from "../assets/1.png";

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
             <div className="flex items-center space-x-2">
              {/* Logo */}
              <Link
                to={ROUTES.HOME}
                className="flex items-center gap-2 shrink-0"
              >
                <img
                  src={Logo}
                  alt="GradLeap Logo"
                  className="h-10 w-auto object-contain"
                />
              </Link>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Empowering the next generation of tech leaders with advanced courses, research opportunities, and career support.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Platform</h3>
            <ul className="space-y-2">
              <li><Link to={ROUTES.COURSES} className="text-gray-500 hover:text-primary text-sm">Browse Courses</Link></li>
              <li><Link to={ROUTES.LIVE_COURSES} className="text-gray-500 hover:text-primary text-sm">Live Workshops</Link></li>
              <li><Link to="/research" className="text-gray-500 hover:text-primary text-sm">Research & Publications</Link></li>
              <li><Link to="/study-abroad" className="text-gray-500 hover:text-primary text-sm">Study Abroad</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link to="/consultation" className="text-gray-500 hover:text-primary text-sm">Free Consultation</Link></li>
              <li><Link to={ROUTES.CAREER_SUPPORT} className="text-gray-500 hover:text-primary text-sm">Career Services</Link></li>
              <li><Link to="/contact" className="text-gray-500 hover:text-primary text-sm">Contact Us</Link></li>
              <li><Link to="/faq" className="text-gray-500 hover:text-primary text-sm">FAQs</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-sm text-gray-500">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                <span>123 Innovation Dr, Tech Valley, CA 94043</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-500">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span>support@gradleap.com</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-500">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} GradLeap. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;