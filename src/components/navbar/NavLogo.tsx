import { Link } from 'react-router-dom';
import Logo from '../../assets/1.png';
import { ROUTES } from '../../utils/constants';

const NavLogo = () => {
  return (
    <Link
      to={ROUTES.HOME}
      className="flex items-center gap-2 shrink-0
                 focus:outline-none focus-visible:ring-2
                 focus-visible:ring-primary/50 rounded-md"
      aria-label="GradLeap Home"
    >
      <img
        src={Logo}
        alt="GradLeap logo"
        className="h-10 w-auto select-none transition-opacity
                   hover:opacity-90"
        draggable={false}
      />
    </Link>
  );
};

export default NavLogo;
