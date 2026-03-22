import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import Sidebar from '../components/Sidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import { FiBookOpen, FiClock, FiAward } from 'react-icons/fi';
import './Dashboard.css';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        const res = await api.get('/enrollments/my');
        setEnrollments(res.data.enrollments);
      } catch (err) {}
      setLoading(false);
    };
    fetchEnrollments();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="dashboard-layout container">
      <Sidebar />
      <div className="dashboard-content">
        <div className="page-header">
          <h1>Welcome, {user?.name}! 👋</h1>
          <p>Continue where you left off</p>
        </div>

        <div className="grid grid-3" style={{ marginBottom: 32 }}>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(108,99,255,0.15)', color: 'var(--primary)' }}>
              <FiBookOpen />
            </div>
            <div className="stat-info">
              <h3>{enrollments.length}</h3>
              <p>Enrolled Courses</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(0,217,166,0.15)', color: 'var(--secondary)' }}>
              <FiClock />
            </div>
            <div className="stat-info">
              <h3>{enrollments.filter(e => e.progress < 100).length}</h3>
              <p>In Progress</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(255,183,77,0.15)', color: '#FFB74D' }}>
              <FiAward />
            </div>
            <div className="stat-info">
              <h3>{enrollments.filter(e => e.progress === 100).length}</h3>
              <p>Completed</p>
            </div>
          </div>
        </div>

        <h2 style={{ marginBottom: 20, fontSize: '1.3rem' }}>My Courses</h2>

        {enrollments.length > 0 ? (
          <div className="enrolled-courses">
            {enrollments.map(enrollment => (
              <Link
                key={enrollment._id}
                to={`/courses/${enrollment.course?._id}`}
                className="enrolled-card glass-card"
              >
                <div className="enrolled-thumbnail">
                  {enrollment.course?.thumbnail ? (
                    <img src={enrollment.course.thumbnail} alt={enrollment.course.title} />
                  ) : (
                    <div className="enrolled-thumb-placeholder"><FiBookOpen /></div>
                  )}
                </div>
                <div className="enrolled-info">
                  <h3>{enrollment.course?.title}</h3>
                  <p>{enrollment.course?.instructor?.name}</p>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${enrollment.progress}%` }}></div>
                  </div>
                  <span className="progress-text">{enrollment.progress}% complete</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="icon">📚</div>
            <h3>No courses yet</h3>
            <p>Start exploring and enroll in your first course!</p>
            <Link to="/courses" className="btn btn-primary">Browse Courses</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
