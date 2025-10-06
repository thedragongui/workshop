import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/experience/briefing', label: 'Briefing' },
  { to: '/experience/challenges', label: 'Defis' },
  { to: '/team/register', label: 'Inscriptions' },
  { to: '/privacy', label: 'Confidentialite' },
];

export const Header = () => {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <span className="app-header__logo" aria-hidden>ESCAPE MTP</span>
        <div>
          <p className="app-header__title">Escape Game Montpellier</p>
          <p className="app-header__subtitle">Decouvrir la ville autrement</p>
        </div>
      </div>
      <nav aria-label="Navigation principale">
        <ul className="app-header__nav">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
