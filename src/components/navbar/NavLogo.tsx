import { Link } from 'react-router-dom';
import Logo from '../../assets/1.png';
import { ROUTES } from '../../utils/constants';

const NavLogo = () => {
  return (
    <Link to={ROUTES.HOME} className="flex items-center gap-2 shrink-0">
      <img src={Logo} alt="GradLeap Logo" className="h-10 w-auto" />
    </Link>
  );
};

export default NavLogo;
