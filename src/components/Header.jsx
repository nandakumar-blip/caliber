// File: Header.jsx
// Description: Site header and navigation component
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Industries Served', path: '/industries' },
  { label: 'Jobs & Careers', path: '/jobs' },
  { label: 'Employers', path: '/employers' },
  { label: 'Candidates', path: '/candidates' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Success Stories', path: '/success-stories' },
  { label: 'Blog & Resources', path: '/blog' },
  { label: 'Contact Us', path: '/contact' }
];

// Function: Header component definition
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen((open) => !open);

  // Render: component JSX structure
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-logo">
          <span>EliteTalent</span>
        </Link>

        <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle navigation">
          <span />
          <span />
          <span />
        </button>

        <nav className={`main-nav ${menuOpen ? 'open' : ''}`}>
          <ul>
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path} end className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <Link to="/jobs" className="button button-primary">
            Find Jobs
          </Link>
          <Link to="/employers" className="button button-secondary">
            Hire Talent
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
