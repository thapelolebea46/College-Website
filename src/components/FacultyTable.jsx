import { useNavigate } from "react-router-dom";
import { faculties } from "./data/faculties";
import { FaArrowRight } from "react-icons/fa";
import "./FacultyTable.scss";

const FacultyTable = () => {
  const navigate = useNavigate();

  const handleClick = (faculty) => {
    navigate(`/faculty/${encodeURIComponent(faculty)}`);
  };

  return (
    <div className="faculty-table-container">
      <h2>Our Faculties</h2>
      <table className="faculty-table">
        <thead>
          <tr>
            <th>Faculty</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {faculties.map((faculty, index) => (
            <tr
              key={index}
              className="faculty-row"
              onClick={() => handleClick(faculty)}
            >
              <td>{faculty}</td>
              <td>
                <FaArrowRight className="arrow-icon" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FacultyTable;
