import React, { useState } from 'react';
import CourseCard from '../components/CourseCard/CourseCard';
import './Courses.scss';

// Sample course data
const coursesData = {
  it: [
    {
      id: 1,
      title: 'Systems Support',
      category: 'IT Qualifications',
      nqfLevel: 5,
      duration: '12 months',
      modules: 8,
      description: 'Training in IT systems support, maintenance, and troubleshooting.'
    },
    {
      id: 2,
      title: 'Technical Support',
      category: 'IT Qualifications',
      nqfLevel: 5,
      duration: '12 months',
      modules: 8,
      description: 'Comprehensive technical support and help desk operations training.'
    },
    {
      id: 3,
      title: 'Information Technology Fundamentals',
      category: 'Fundamental Subjects',
      duration: '6 months',
      modules: 6,
      description: 'Basic IT skills for all professional fields.'
    }
  ],
  engineering: [
    {
      id: 4,
      title: 'Electrical Engineering',
      category: 'National Engineering',
      nqfLevel: 6,
      duration: '24 months',
      modules: 12,
      description: 'Electrical engineering principles and practical applications.'
    },
    {
      id: 5,
      title: 'Civil Engineering',
      category: 'National Engineering',
      nqfLevel: 6,
      duration: '24 months',
      modules: 12,
      description: 'Civil engineering and construction management.'
    }
  ],
  business: [
    {
      id: 6,
      title: 'Project Management',
      category: 'Project Management',
      duration: '6 months',
      modules: 6,
      description: 'Essential project management methodologies and tools.'
    },
    {
      id: 7,
      title: 'Office Administration',
      category: 'Fundamental Subjects',
      duration: '4 months',
      modules: 4,
      description: 'Professional office administration and management skills.'
    }
  ],
  hospitality: [
    {
      id: 8,
      title: 'Hospitality Management',
      category: 'Hospitality Studies',
      duration: '8 months',
      modules: 8,
      description: 'Comprehensive hospitality and tourism management.'
    }
  ],
  logistics: [
    {
      id: 9,
      title: 'Supply Chain Management',
      category: 'Logistics',
      duration: '8 months',
      modules: 8,
      description: 'Modern logistics and supply chain optimization techniques.'
    }
  ],
  education: [
    {
      id: 10,
      title: 'Early Childhood Development',
      category: 'Education',
      duration: '10 months',
      modules: 8,
      description: 'Child development and early education methodologies.'
    }
  ]
};

const Courses = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const allCourses = Object.values(coursesData).flat();

  const filteredCourses = activeCategory === 'all' 
    ? allCourses 
    : coursesData[activeCategory] || [];

  return (
    <div className="courses-page">
      <section className="hero-section">
        <div className="container">
          <h1>Our Courses</h1>
          <p>Browse through our comprehensive range of short courses and occupational programs</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="courses-filter">
            <button 
              className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All Courses
            </button>
            {Object.keys(coursesData).map(category => (
              <button
                key={category}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category.toUpperCase()} Courses
              </button>
            ))}
          </div>

          <div className="courses-grid">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;