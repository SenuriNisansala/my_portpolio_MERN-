import { NavLink } from 'react-router-dom';

const linkClass = ({ isActive }) => (isActive ? 'active' : '');

export default function Navbar() {
  return (
    <header className="chrome-bar">
      <div className="chrome-bar__inner">
        <div className="chrome-dots">
          <span />
          <span />
          <span />
        </div>
        <div className="chrome-tab">
          <strong>portfolio.jsx</strong>
        </div>
        <nav className="chrome-nav">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/projects" className={linkClass}>Projects</NavLink>
          <NavLink to="/admin" className={({ isActive }) => `chrome-nav__admin ${isActive ? 'active' : ''}`}>
            Admin
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
