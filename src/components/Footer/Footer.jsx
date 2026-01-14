import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.scss';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__section">
            <h3>Academic Excellence College</h3>
            <p>
              Registered with the Department of Higher Education and Training.<br />
              All qualifications are SAQA registered.
            </p>
            <div className="footer__contact">
              <p>📍 123 Education Street, City Center</p>
              <p>📞 (012) 345-6789</p>
              <p>✉️ info@academicexcellence.co.za</p>
            </div>
          </div>
          
          <div className="footer__section">
            <h4>Quick Links</h4>
            <ul className="footer__links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/qualifications">Qualifications</Link></li>
              <li><a href="#admissions">Admissions</a></li>
              <li><Link to="/apply">Online Application</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          
          <div className="footer__section">
            <h4>Study Fields</h4>
            <ul className="footer__links">
              <li>Engineering Studies</li>
              <li>Information Technology</li>
              <li>Business Management</li>
              <li>Hospitality & Tourism</li>
              <li>Education & ECD</li>
              <li>Logistics & Supply Chain</li>
            </ul>
          </div>
          
          <div className="footer__section">
            <h4>Newsletter</h4>
            <p>Subscribe for updates on courses and admissions</p>
            <div className="footer__newsletter">
              <input type="email" placeholder="Your email" className="footer__input" />
              <button className="btn btn-primary">Subscribe</button>
            </div>
          </div>
        </div>
        
        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Academic Excellence College. All rights reserved.</p>
          <div className="footer__legal">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/accreditation">Accreditation</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;