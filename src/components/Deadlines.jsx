import Countdown from "../components/Countdown";
import { Link } from "react-router-dom";
import {
  FaFileAlt,
  FaClipboardCheck,
  FaSearch,
  FaBook
} from "react-icons/fa";
import "./Deadlines.scss";

const Deadlines = () => {
  return (
    <div className="deadlines-container">
      <h1>Important Academic Deadlines</h1>
      <p className="intro">
        Stay informed about key dates to avoid missing your opportunity to
        apply, register, or complete fee payments.
      </p>

      <div className="deadlines-grid">
        <Countdown
          label="Application Deadline"
          targetDate="2026-09-30T23:59:59"
        />

        <Countdown
          label="Registration Deadline"
          targetDate="2026-01-31T23:59:59"
        />

        <Countdown
          label="Registration Fees Due"
          targetDate="2026-02-15T23:59:59"
        />
      </div>
      <div className="deadlines-actions">
        <Link to="/apply" className="deadline-btn">
          <FaFileAlt /> APPLY NOW
        </Link>

        <Link to="/registration" className="deadline-btn">
          <FaClipboardCheck /> REGISTER
        </Link>

        <Link to="/faculties" className="deadline-btn outline">
          <FaBook /> COURSES
        </Link>

        <Link to="/status" className="deadline-btn outline">
          <FaSearch /> CHECK STATUS
        </Link>
      </div>
    </div>
  );
};

export default Deadlines;
