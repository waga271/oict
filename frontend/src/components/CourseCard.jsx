import { Link } from 'react-router-dom';
import { FiStar, FiUsers, FiBookOpen, FiClock } from 'react-icons/fi';
import './CourseCard.css';

const CourseCard = ({ course }) => {
  const getLevelColor = (level) => {
    switch(level) {
      case 'Beginner': return 'badge-success';
      case 'Intermediate': return 'badge-warning';
      case 'Advanced': return 'badge-danger';
      default: return 'badge-primary';
    }
  };

  return (
    <Link to={`/courses/${course._id}`} className="course-card glass-card">
      <div className="card-thumbnail">
        {course.thumbnail ? (
          <img src={course.thumbnail} alt={course.title} />
        ) : (
          <div className="card-thumbnail-placeholder">
            <FiBookOpen />
          </div>
        )}
        <span className={`badge ${getLevelColor(course.level)} card-level`}>
          {course.level}
        </span>
      </div>

      <div className="card-body">
        <span className="card-category">{course.category}</span>
        <h3 className="card-title">{course.title}</h3>
        <p className="card-description">
          {course.description?.substring(0, 100)}{course.description?.length > 100 ? '...' : ''}
        </p>

        <div className="card-instructor">
          <div className="instructor-avatar">
            {course.instructor?.name?.charAt(0).toUpperCase() || 'I'}
          </div>
          <span>{course.instructor?.name || 'Instructor'}</span>
        </div>

        <div className="card-meta">
          <div className="meta-item">
            <FiStar className="star-icon" />
            <span>{course.rating > 0 ? course.rating.toFixed(1) : 'New'}</span>
          </div>
          <div className="meta-item">
            <FiUsers />
            <span>{course.enrollmentCount}</span>
          </div>
          <div className="meta-item">
            <FiBookOpen />
            <span>{course.lessons?.length || 0} lessons</span>
          </div>
        </div>

        <div className="card-footer">
          <span className="card-price">
            {course.price === 0 ? 'Free' : `$${course.price.toFixed(2)}`}
          </span>
          <span className="card-cta">View Course →</span>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
