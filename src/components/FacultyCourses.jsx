import { useParams , Link} from "react-router-dom";
import { useState } from "react";
import { coursesData } from "./data/coursesData";
import { FaChevronRight } from "react-icons/fa";
import "./FacultyCourses.scss";

import EngineeringImg from "./images/engineering.png";
import ITImg from "./images/it.png";
import BusinessImg from "./images/business.png";
import HospitalityImg from "./images/hospitality.png";
import EducationImg from "./images/education.png";
import OfficeImg from "./images/office.png";
import PublicImg from "./images/public.png";
import LogisticsImg from "./images/logistics.png";
import SupplyChainImg from "./images/supply-chain.png";
import BusinessStudiesImg from "./images/business-studies.png";

import "./FacultyCourses.scss";


const facultyImages = {
  "Engineering Studies": EngineeringImg,
  "Information Technology": ITImg,
  "Business Management": BusinessImg,
  "Hospitality & Tourism": HospitalityImg,
  "Education & ECD": EducationImg,
  "Office Administration": OfficeImg,
  "Public Management": PublicImg,
  "Logistics & Supply Chain": LogisticsImg,
  "Supply Chain": SupplyChainImg,
  "Business Studies": BusinessStudiesImg
};


const FacultyCourses = () => {
  const { facultyName } = useParams();
  const decodedName = decodeURIComponent(facultyName);
  const courses = coursesData[decodedName] || [];

  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <div className="faculty-courses-container">
      <h1>{decodedName}</h1>

      {!selectedCourse && (
        <>
          <img
            src={facultyImages[decodedName]}
            alt={decodedName}
            className="faculty-image"
          />
          <h3>Courses Available:</h3>
          <ul className="course-list">
            {courses.map((course, index) => (
              <li
                key={index}
                className="course-item"
                onClick={() => setSelectedCourse(course)}
              >
                {course.name} (NQF {course.level}) <FaChevronRight />
              </li>
            ))}
          </ul>
        </>
      )}

     {selectedCourse && (
  <div className="course-details">
    <button
      className="back-btn"
      onClick={() => setSelectedCourse(null)}
    >
      ← Back to Courses
    </button>

    <h2>{selectedCourse.name} (NQF {selectedCourse.level})</h2>

    <img
      src={facultyImages[decodedName]}
      alt={decodedName}
      className="faculty-image"
    />

    <p><b>Intended For:</b> {selectedCourse.intendedFor}</p>
    <p><b>Duration:</b> {selectedCourse.duration}</p>
    <p><b>Requirements:</b> {selectedCourse.requirements}</p>

    <h3>Curriculum</h3>
    <table className="curriculum-table">
      <thead>
        <tr>
          <th>Module</th>
          <th>Credits</th>
          <th>Type</th>
        </tr>
      </thead>
      <tbody>
        {selectedCourse.curriculum.map((module, idx) => (
          <tr key={idx}>
            <td>{module.module}</td>
            <td>{module.credits}</td>
            <td>{module.type}</td>
          </tr>
        ))}
      </tbody>
    </table>

    {/* FEE QUOTATION LINK */}
    <div className="fee-cta">
      <Link to="/fees" className="fee-btn">
        FEE QUOTATION
      </Link>
    </div>
      <div className="fee-cta">
      <Link to="/apply" className="fee-btn">
        APPLY
      </Link>
    </div>
  </div>
)}

    </div>
  );
};

export default FacultyCourses;
