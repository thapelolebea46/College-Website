import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./Navbar.scss";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menu on scroll
  useEffect(() => {
    const handleScroll = () => {
      setMenuOpen(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar__container">
        {/* Logo */}
        <div className="navbar__logo">
          Academic Excellence <span>College</span>
        </div>

        {/* Hamburger */}
        <div
          className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Links */}
        <ul
          ref={menuRef}
          className={`navbar__menu ${menuOpen ? "active" : ""}`}
        >
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link></li>
          <li><Link to="/faculties" onClick={() => setMenuOpen(false)}>Faculties</Link></li>
          <li><Link to="/admissions" onClick={() => setMenuOpen(false)}>Admissions</Link></li>
          <li><Link to="/campuses" onClick={() => setMenuOpen(false)}>Campuses</Link></li>
          <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contacts</Link></li>

          <li className="apply-btn">
            <Link to="/apply" onClick={() => setMenuOpen(false)}>Apply Now</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
