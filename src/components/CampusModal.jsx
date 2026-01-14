import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import "./CampusModal.scss";

const CampusModal = ({ campus, onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>
          &times;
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
      </div>
    </div>
  );
};

export default CampusModal;
