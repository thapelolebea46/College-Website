import { Link } from "react-router-dom";
import "./Footer.scss";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        

        {/* Column 1 */}
        <div className="footer__col">
          <h3>Academic Excellence College</h3>
          <p>
            Registered with the Department of Higher Education and Training.
            <br />
            All qualifications are SAQA registered.
          </p>

          <p>📍 123 Education Street, City Center</p>
          <p>📞 (012) 345-6789</p>
          <p>✉️ info@academicexcellence.co.za</p>
        </div>

        {/* Column 2 */}
       <div className="footer__col">
  <h4>Quick Links</h4>
  <ul>
    <li><Link to="/">Home</Link></li>
    <li><Link to="/faculties">Courses</Link></li>
    <li><Link to="/admissions">Admissions</Link></li>
    <li><Link to="/apply">Online Application</Link></li>
    <li><Link to="/contact">Contact Us</Link></li>
  </ul>
</div>


        {/* Column 3 */}
      <div className="footer__col">
  <h4>Study Fields</h4>
  <ul>
    <li><Link to="/faculty/Engineering Studies">Engineering Studies</Link></li>
    <li><Link to="/faculty/Information Technology">Information Technology</Link></li>
    <li><Link to="/faculty/Business Management">Business Management</Link></li>
    <li><Link to="/faculty/Hospitality & Tourism">Hospitality & Tourism</Link></li>
    <li><Link to="/faculty/Education & ECD">Education & ECD</Link></li>
    <li><Link to="/faculty/Logistics & Supply Chain">Logistics & Supply Chain</Link></li>
  </ul>
</div>


        {/* Column 4 */}
        <div className="footer__col">
          <h4>Newsletter</h4>
          <p>Subscribe for updates on courses and admissions</p>

          <form className="newsletter">
            <input type="email" placeholder="Your email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <p>© 2026 Academic Excellence College. All rights reserved.</p>

        <div className="footer__links">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Accreditation</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
