import { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import CampusModal from "./CampusModal";
import { campuses } from "./data/campuses";
import "./Campuses.scss";

const Campuses = () => {
  const [selectedCampus, setSelectedCampus] = useState(null);

  return (
    <section className="campuses">
      <h2>Our Campuses</h2>

      {/* Campus Cards */}
      <div className="campuses__grid">
        {campuses.map((campus) => (
          <div className="campus-card" key={campus.id}>
            <FaMapMarkerAlt className="icon" />
            <h3>{campus.name}</h3>
            <span className="location">{campus.location}</span>

            <button
              className="view-btn"
              onClick={() => setSelectedCampus(campus)}
            >
              View Campus
            </button>
          </div>
        ))}
      </div>

      {/* Campus Modal */}
      {selectedCampus && (
        <CampusModal
          campus={selectedCampus}
          onClose={() => setSelectedCampus(null)}
        />
      )}
    </section>
  );
};

export default Campuses;
