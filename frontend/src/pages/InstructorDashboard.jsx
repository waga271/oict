import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import Sidebar from '../components/Sidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from '../components/Toast';
import { FiBookOpen, FiUsers, FiStar, FiDollarSign, FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
import './Dashboard.css';

const InstructorDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await api.get('/courses/instructor/my');
      setCourses(res.data.courses);
    } catch (err) {}
    setLoading(false);
  };

  const deleteCourse = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return;
    try {
      await api.delete(`/courses/${id}`);
      toast.success('Course deleted');
      fetchCourses();
    } catch (err) {
      toast.error('Failed to delete course');
    }
  };

  const totalStudents = courses.reduce((acc, c) => acc + c.enrollmentCount, 0);
  const avgRating = courses.length > 0
    ? (courses.reduce((acc, c) => acc + c.rating, 0) / courses.length).toFixed(1)
    : '0';

  if (loading) return <LoadingSpinner />;

  return (
    <div className="dashboard-layout container">
      <Sidebar />
      <div className="dashboard-content">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1>Instructor Dashboard</h1>
            <p>Manage your courses and track performance</p>
          </div>
          <Link to="/instructor/create" className="btn btn-primary">
            <FiPlus /> New Course
          </Link>
        </div>

        <div className="grid grid-4" style={{ marginBottom: 32 }}>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(108,99,255,0.15)', color: 'var(--primary)' }}><FiBookOpen /></div>
            <div className="stat-info"><h3>{courses.length}</h3><p>Total Courses</p></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(0,217,166,0.15)', color: 'var(--secondary)' }}><FiUsers /></div>
            <div className="stat-info"><h3>{totalStudents}</h3><p>Total Students</p></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(255,215,0,0.15)', color: '#FFD700' }}><FiStar /></div>
            <div className="stat-info"><h3>{avgRating}</h3><p>Avg Rating</p></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(255,107,107,0.15)', color: 'var(--accent)' }}><FiDollarSign /></div>
            <div className="stat-info"><h3>{courses.filter(c => c.isPublished).length}</h3><p>Published</p></div>
          </div>
        </div>

        <h2 style={{ marginBottom: 20, fontSize: '1.3rem' }}>Your Courses</h2>

        {courses.length > 0 ? (
          <div className="instructor-course-grid">
            {courses.map(course => (
              <div key={course._id} className="glass-card instructor-course-card">
                <h3>{course.title}</h3>
                <div className="card-meta-row">
                  <span><FiUsers /> {course.enrollmentCount} students</span>
                  <span><FiBookOpen /> {course.lessons?.length || 0} lessons</span>
                  <span><FiStar /> {course.rating > 0 ? course.rating.toFixed(1) : 'N/A'}</span>
                </div>
                <div className="status-badges">
                  <span className={`badge ${course.isPublished ? 'badge-success' : 'badge-warning'}`}>
                    {course.isPublished ? 'Published' : 'Draft'}
                  </span>
                  <span className={`badge ${course.isApproved ? 'badge-success' : 'badge-warning'}`}>
                    {course.isApproved ? 'Approved' : 'Pending'}
                  </span>
                </div>
                <div className="course-actions">
                  <Link to={`/instructor/edit/${course._id}`} className="btn btn-secondary btn-sm">
                    <FiEdit /> Edit
                  </Link>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteCourse(course._id)}>
                    <FiTrash2 /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="icon">📝</div>
            <h3>No courses yet</h3>
            <p>Create your first course and start teaching!</p>
            <Link to="/instructor/create" className="btn btn-primary"><FiPlus /> Create Course</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default InstructorDashboard;
