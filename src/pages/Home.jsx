import React from 'react';
import Hero from '../components/Hero/Hero';
import AdmissionDeadline from '../components/AdmissionDeadline/AdmissionDeadline';
import CourseCard from '../components/CourseCard/CourseCard';
import './Home.scss';

// Sample data
const featuredCourses = [
  {
    id: 1,
    title: 'Systems Support (NQF Level 5)',
    category: 'IT Qualifications',
    nqfLevel: 5,
    duration: '12 months',
    modules: 8,
    description: 'Comprehensive training in IT systems support and maintenance.'
  },
  {
    id: 2,
    title: 'Electrical Engineering',
    category: 'National Engineering',
    nqfLevel: 6,
    duration: '24 months',
    modules: 12,
    description: 'Advanced electrical engineering principles and applications.'
  },
  {
    id: 3,
    title: 'Project Management',
    category: 'Business',
    duration: '6 months',
    modules: 6,
    description: 'Essential project management skills for modern workplaces.'
  }
];

const studyFields = [
  'Information Technology & Computer Science',
  'Engineering Studies (Electrical, Civil, Chemical)',
  'Business & Project Management',
  'Logistics & Supply Chain Management',
  'Hospitality & Tourism',
  'Education & Early Childhood Development',
  'Occupational Certificates',
  'Fundamental Subjects'
];

const Home = () => {
  return (
    <div className="home">
      <Hero />
      
      <section className="section" id="overview">
        <div className="container">
          <h2 className="section-title">About Our Institution</h2>
          <div className="overview-content">
            <p className="overview-text">
              Academic Excellence College is a registered institution offering a wide range 
              of accredited qualifications. We are committed to providing quality education 
              that equips students with practical skills and theoretical knowledge for 
              successful careers.
            </p>
            
            <div className="study-fields">
              <h3>Our Study Fields</h3>
              <ul className="fields-list">
                {studyFields.map((field, index) => (
                  <li key={index} className="field-item">{field}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section courses-preview">
        <div className="container">
          <h2 className="section-title">Featured Courses</h2>
          <div className="courses-grid">
            {featuredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          <div className="text-center">
            <a href="/courses" className="btn btn-primary">View All Courses</a>
          </div>
        </div>
      </section>

      <AdmissionDeadline />
    </div>
  );
};

export default Home;