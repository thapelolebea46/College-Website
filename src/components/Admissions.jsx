import { Link } from "react-router-dom";
import "./Admissions.scss";
import {
  FaFileAlt,
  FaSearch,
  FaClipboardCheck,
  FaMoneyCheckAlt,
  FaBook
} from "react-icons/fa";


const Admissions = () => {
  return (
    <div className="admissions-container">
    <div className="admissions-actions">
  <Link to="/apply" className="admissions-btn">
    <FaFileAlt className="btn-icon" />
    APPLY NOW
  </Link>

  <Link to="/status" className="admissions-btn">
    <FaSearch className="btn-icon" />
    CHECK STATUS
  </Link>

  <Link to="/registration" className="admissions-btn">
    <FaClipboardCheck className="btn-icon" />
    REGISTRATION
  </Link>

  <Link to="/fees" className="admissions-btn">
    <FaMoneyCheckAlt className="btn-icon" />
    STUDY FEES QUOTATION
  </Link>

  <Link to="/faculties" className="admissions-btn outline">
    <FaBook className="btn-icon" />
    COURSES
  </Link>
</div>
</div>
  );
};

export default Admissions;
