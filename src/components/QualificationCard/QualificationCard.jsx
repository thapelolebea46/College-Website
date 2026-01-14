import React from 'react';
import { Link } from 'react-router-dom';
import './QualificationCard.scss';

const QualificationCard = ({ qualification }) => {
  return (
    <div className="qualification-card">
      <div className="qualification-card__header">
        <span className="qualification-card__field">{qualification.field}</span>
        <span className="qualification-card__type">{qualification.type}</span>
      </div>
      
      <div className="qualification-card__content">
        <h3 className="qualification-card__title">{qualification.title}</h3>
        <p className="qualification-card__description">{qualification.description}</p>
        
        <div className="qualification-card__details">
          <div className="qualification-card__detail">
            <span className="qualification-card__detail-label">NQF Level:</span>
            <span className="qualification-card__detail-value">{qualification.nqfLevel}</span>
          </div>
          <div className="qualification-card__detail">
            <span className="qualification-card__detail-label">Duration:</span>
            <span className="qualification-card__detail-value">{qualification.duration}</span>
          </div>
        </div>
      </div>
      
      <div className="qualification-card__footer">
        <Link to={`/qualification/${qualification.id}`} className="btn btn-secondary">
          View Details
        </Link>
        <button className="btn btn-outline">Download Info Pack</button>
      </div>
    </div>
  );
};

export default QualificationCard;