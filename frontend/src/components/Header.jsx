import { NavLink } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import Logo from './Logo.jsx';

const linkStyle = ({ isActive }) =>
  `flex min-h-12 items-center underline-offset-8 hover:underline ${isActive ? 'font-semibold underline' : ''}`;

export default function Header() {
  const { user, logOut } = useAuth();

  return (
    <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 px-5 pt-5">
      <Logo />
      {user && (
        <nav className="flex gap-5 sm:gap-6">
          {user.tastes && <NavLink to="/dishes" className={linkStyle}>Dishes</NavLink>}
          <NavLink to="/taste" className={linkStyle}>Taste</NavLink>
          <NavLink to="/favourites" className={linkStyle}>Favourites</NavLink>
          <button type="button" onClick={logOut} className="min-h-12 cursor-pointer underline-offset-8 hover:underline">
            Log out
          </button>
        </nav>
      )}
    </header>
  );
}
