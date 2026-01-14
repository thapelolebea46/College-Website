import React from 'react';
import { Link } from 'react-router-dom';
import './CourseCard.scss';

const CourseCard = ({ course }) => {
  return (
    <div className="course-card">
      <div className="course-card__header">
        <span className="course-card__category">{course.category}</span>
        {course.nqfLevel && (
          <span className="course-card__level">NQF {course.nqfLevel}</span>
        )}
      </div>
      
      <div className="course-card__content">
        <h3 className="course-card__title">{course.title}</h3>
        <p className="course-card__description">{course.description}</p>
        
        <div className="course-card__details">
          <div className="course-card__detail">
            <span className="course-card__detail-label">Duration:</span>
            <span className="course-card__detail-value">{course.duration}</span>
          </div>
          {course.modules && (
            <div className="course-card__detail">
              <span className="course-card__detail-label">Modules:</span>
              <span className="course-card__detail-value">{course.modules}</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="course-card__footer">
        <Link to={`/course/${course.id}`} className="btn btn-secondary">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CourseCard;