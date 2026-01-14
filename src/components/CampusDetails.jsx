import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import "./CampusDetails.scss";

const CampusDetails = ({ campus, onClose }) => {
    if(campus.name==null)
    {
        campus.name="none";
    }
  return (
    <section className="campus-details">
      <button className="close-btn" onClick={onClose}>
        &times; Close
      </button>

      <h1>{campus.name}</h1>

      <div className="info">
        <p>
          <FaMapMarkerAlt /> {campus.address}
        </p>
        <p>
          <FaPhoneAlt /> {campus.phone}
        </p>
      </div>

      <h3>Faculties at this Campus</h3>
      <div className="faculties">
        {campus.faculties.map((faculty, index) => (
          <div className="faculty-card" key={index}>
            {faculty.name}
          </div>
        ))}
      </div>
    </section>
  );
};

export default CampusDetails;
