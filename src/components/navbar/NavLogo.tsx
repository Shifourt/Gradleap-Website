import { Link } from 'react-router-dom';
import Logo from '../../assets/GradLeap_Logo.png';
import Logo2 from '../../assets/Gradleap_logo2.png';
import { ROUTES } from '../../routes/routes';

const NavLogo = () => {
  return (
    <Link
      to={ROUTES.HOME}
      className="flex items-center gap-2 shrink-0
                 focus:outline-none focus-visible:ring-2
                 focus-visible:ring-primary/50 rounded-md"
      aria-label="GradLeap Home"
    >
      {/* 1. Light Mode Logo: Visible by default, hidden in dark mode */}
      <img
        src={Logo}
        alt="GradLeap logo"
        className="h-10 w-auto select-none transition-opacity hover:opacity-90 block dark:hidden"
        draggable={false}
      />

      {/* 2. Dark Mode Logo: Hidden by default, visible in dark mode */}
      <img
        src={Logo2}
        alt="GradLeap logo"
        className="h-10 w-auto select-none transition-opacity hover:opacity-90 hidden dark:block"
        draggable={false}
      />
    </Link>
  );
};

export default NavLogo;