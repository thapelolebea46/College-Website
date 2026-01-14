import React from 'react';
import QualificationCard from '../components/QualificationCard/QualificationCard';
import './Qualifications.scss';

const qualificationsData = {
  engineering: [
    {
      id: 'eng-1',
      title: 'National Diploma: Electrical Engineering',
      field: 'Engineering',
      nqfLevel: 6,
      duration: '3 years',
      type: 'National Certificate',
      description: 'Comprehensive electrical engineering qualification with practical training.'
    },
    {
      id: 'eng-2',
      title: 'National Certificate: Civil Engineering',
      field: 'Engineering',
      nqfLevel: 5,
      duration: '2 years',
      type: 'National Certificate',
      description: 'Civil engineering principles and construction management.'
    }
  ],
  it: [
    {
      id: 'it-1',
      title: 'Higher Certificate: Systems Support',
      field: 'Information Technology',
      nqfLevel: 5,
      duration: '1 year',
      type: 'NQF Registered',
      description: 'IT systems support and technical infrastructure management.'
    },
    {
      id: 'it-2',
      title: 'Diploma: Information Technology',
      field: 'Information Technology',
      nqfLevel: 6,
      duration: '3 years',
      type: 'National Diploma',
      description: 'Comprehensive IT qualification covering multiple specializations.'
    }
  ],
  business: [
    {
      id: 'bus-1',
      title: 'Occupational Certificate: Project Management',
      field: 'Business',
      nqfLevel: 5,
      duration: '18 months',
      type: 'Occupational Certificate',
      description: 'Project management methodologies and practical applications.'
    }
  ],
  education: [
    {
      id: 'edu-1',
      title: 'Diploma: Early Childhood Development',
      field: 'Education',
      nqfLevel: 6,
      duration: '3 years',
      type: 'National Diploma',
      description: 'Early childhood development and educational methodologies.'
    }
  ]
};

const Qualifications = () => {
  return (
    <div className="qualifications-page">
      <section className="hero-section">
        <div className="container">
          <h1>Accredited Qualifications</h1>
          <p>Formal qualifications recognized by SAQA and industry bodies</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {Object.entries(qualificationsData).map(([field, qualifications]) => (
            <div key={field} className="qualification-field">
              <h2 className="field-title">{field.toUpperCase()} Qualifications</h2>
              <div className="qualifications-grid">
                {qualifications.map(qualification => (
                  <QualificationCard 
                    key={qualification.id} 
                    qualification={qualification} 
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Qualifications;