import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.scss';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header__content">
          <Link to="/" className="header__logo">
            <h1>Academic Excellence College</h1>
            <span className="header__tagline">Shaping Future Leaders</span>
          </Link>

          <button 
            className={`header__hamburger ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`header__nav ${isMenuOpen ? 'active' : ''}`}>
            <ul className="header__nav-list">
              <li className="header__nav-item">
                <Link to="/" className="header__nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
              </li>
              <li className="header__nav-item">
                <Link to="/courses" className="header__nav-link" onClick={() => setIsMenuOpen(false)}>Courses</Link>
              </li>
              <li className="header__nav-item">
                <Link to="/qualifications" className="header__nav-link" onClick={() => setIsMenuOpen(false)}>Qualifications</Link>
              </li>
              <li className="header__nav-item">
                <a href="#admissions" className="header__nav-link" onClick={() => setIsMenuOpen(false)}>Admissions</a>
              </li>
              <li className="header__nav-item">
                <Link to="/apply" className="btn btn-primary">Apply Now</Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;