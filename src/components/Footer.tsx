import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight
} from 'lucide-react';
import { ROUTES } from '../routes/routes';
import NavLogo from '../components/navbar/NavLogo';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 pt-20 pb-10 overflow-hidden">
      
      {/* Decorative Gradient Flare */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* 1. Brand & Newsletter Area (Spans 4 columns) */}
          <div className="lg:col-span-4 space-y-8">
            <Link to={ROUTES.HOME} className="inline-block hover:opacity-80 transition-opacity">
              <NavLogo />
            </Link>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-sm font-medium">
              Empowering the next generation of tech leaders with advanced
              courses, research opportunities, and global career support.
            </p>
            {/* Added Trade License here with professional styling */}
            <div className="flex flex-col gap-1 border-l border-slate-200 dark:border-slate-800 pl-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                Official Certification
              </p>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wider">
                Trade License: TRAD/DNCC/027276/2025
              </p>
            </div>
          </div>

          {/* 2. Platform Links (Spans 2 columns) */}
          <div className="lg:col-span-2">
            <h3 className="font-black text-slate-900 dark:text-white mb-6 text-sm uppercase tracking-wider">Platform</h3>
            <ul className="space-y-4">
              {[
                { label: 'Browse Courses', to: ROUTES.COURSES },
                { label: 'Live Workshops', to: '/courses?type=LIVE' },
                { label: 'Research Lab', to: ROUTES.RESEARCH },
                { label: 'Study Abroad', to: ROUTES.STUDY_ABROAD }
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-slate-500 hover:text-primary text-sm font-medium transition-colors flex items-center group">
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Support Links (Spans 2 columns) */}
          <div className="lg:col-span-2">
            <h3 className="font-black text-slate-900 dark:text-white mb-6 text-sm uppercase tracking-wider">Support</h3>
            <ul className="space-y-4">
              {[
                { label: 'Free Consultation', to: ROUTES.CONSULTANCY },
                { label: 'Career Services', to: ROUTES.SERVICES },
                { label: 'Success Stories', to: ROUTES.JOBPLACEMENT },
                { label: 'FAQs', to: ROUTES.FAQ },
                {label: 'About Us', to: '/about' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-slate-500 hover:text-primary text-sm font-medium transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Contact Info (Spans 4 columns) */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-8 rounded-[2rem] shadow-sm">
            <h3 className="font-black text-slate-900 dark:text-white mb-6 text-sm uppercase tracking-wider">Get in Touch</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 group">
                <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                  DIT Road, East Rampura, <br /> Rampura, Dhaka-1219
                </span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">contact@gradleap.org</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">+880 184 214 7978</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 5. LEGAL & POLICIES - MOBILE RESPONSIVE */}
        <div className="py-8 border-t border-slate-100 dark:border-slate-900/50 mt-10">
          <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-4 md:gap-8">
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {[
                { label: "Cancellation & Refund", to: "/Refund-Policy" },
                { label: "Privacy Policy", to: "/privacy" },
                { label: "Terms & Conditions", to: "/terms" },
              ].map((policy, idx) => (
                <div key={policy.label} className="flex items-center">
                  <Link
                    to={policy.to}
                    className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-colors duration-300"
                  >
                    {policy.label}
                  </Link>
                  {/* Visual Dot Separator (Hidden on mobile stack) */}
                  {idx !== 2 && (
                    <span className="hidden md:block ml-6 w-1 h-1 rounded-full bg-slate-200 dark:bg-slate-800" />
                  )}
                </div>
              ))}
            </div>
            
            {/* Optional: Simple Trust Badge for Mobile */}
            <div className="md:hidden w-12 h-px bg-slate-100 dark:bg-slate-900 my-2" />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-200 dark:border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">
            <div className="block">© {currentYear} <span className="text-primary">GradLeap</span>. Built for the future.</div>
            <div className="pt-2">Developed & Maintained By
            <a 
              href="https://petrichortechlab.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="ml-1 font-medium underline decoration-muted-foreground/30 underline-offset-4 transition-colors text-primary hover:decoration-primary"
            >
              Petrichor Tech Lab.
            </a> 
            <span className="ml-2">— 880 167 003 6956</span></div>
          </div>

          {/* Social Icons with Hover Animation */}
          <div className="flex gap-2">
            {[
              { icon: Linkedin, href: "https://www.linkedin.com/company/gradleap2020", label: "LinkedIn" },
              { icon: Instagram, href: "https://www.instagram.com/gradleapbd", label: "Instagram" },
              { icon: Facebook, href: "https://www.facebook.com/share/17dM6AKV4L", label: "Facebook" },
              { icon: Youtube, href: "https://www.youtube.com/@GradLeap2024", label: "YouTube" },
            ].map((social) => (
              <motion.a
                key={social.label}
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 flex items-center justify-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-400 hover:text-primary hover:border-primary transition-all duration-300 shadow-sm"
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;