import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.scss';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__content">
          <h1 className="hero__title">Empowering Minds, Building Careers</h1>
          <p className="hero__subtitle">
            A premier institution offering accredited qualifications in Engineering, 
            IT, Business, and more. Your journey to professional success starts here.
          </p>
          <div className="hero__cta">
            <Link to="/courses" className="btn btn-primary">Browse Courses</Link>
            <Link to="/qualifications" className="btn btn-outline">View Qualifications</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;