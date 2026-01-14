import React from 'react';
import './AdmissionDeadline.scss';

const AdmissionDeadline = () => {
  const deadlines = [
    {
      period: 'January Intake',
      registrationOpen: '1 October',
      admissionDeadline: '15 December',
      status: 'open'
    },
    {
      period: 'April Intake',
      registrationOpen: '1 February',
      admissionDeadline: '15 March',
      status: 'upcoming'
    },
    {
      period: 'July Intake',
      registrationOpen: '1 May',
      admissionDeadline: '15 June',
      status: 'upcoming'
    },
    {
      period: 'October Intake',
      registrationOpen: '1 August',
      admissionDeadline: '15 September',
      status: 'upcoming'
    }
  ];

  return (
    <section className="admission-deadline" id="admissions">
      <div className="container">
        <h2 className="section-title">Registration & Admissions</h2>
        <p className="deadline-subtitle">
          Stay informed about our intake periods and application deadlines
        </p>
        
        <div className="deadlines-grid">
          {deadlines.map((deadline, index) => (
            <div key={index} className={`deadline-card ${deadline.status}`}>
              <div className="deadline-card__header">
                <h3>{deadline.period}</h3>
                <span className={`status-badge ${deadline.status}`}>
                  {deadline.status === 'open' ? 'Now Open' : 'Upcoming'}
                </span>
              </div>
              
              <div className="deadline-card__content">
                <div className="deadline-info">
                  <div className="info-item">
                    <span className="info-label">Registration Opens:</span>
                    <span className="info-value">{deadline.registrationOpen}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Admission Deadline:</span>
                    <span className="info-value">{deadline.admissionDeadline}</span>
                  </div>
                </div>
              </div>
              
              <div className="deadline-card__footer">
                <button className="btn btn-primary">Apply Now</button>
                <button className="btn btn-outline">Download Form</button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="deadline-notes">
          <p>
            <strong>Note:</strong> Late applications may be considered subject to availability. 
            Contact our admissions office for more information.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AdmissionDeadline;