import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import Sidebar from '../components/Sidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from '../components/Toast';
import { FiUsers, FiBookOpen, FiDollarSign, FiTrendingUp, FiCheck, FiX, FiTrash2 } from 'react-icons/fi';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('overview');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, usersRes, coursesRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/admin/courses')
      ]);
      setStats(statsRes.data.stats);
      setUsers(usersRes.data.users);
      setCourses(coursesRes.data.courses);
    } catch (err) {
      toast.error('Failed to load admin data');
    }
    setLoading(false);
  };

  const changeRole = async (userId, role) => {
    try {
      await api.put(`/admin/users/${userId}/role`, { role });
      toast.success('Role updated');
      fetchData();
    } catch (err) {
      toast.error('Failed to update role');
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await api.delete(`/admin/users/${userId}`);
      toast.success('User deleted');
      fetchData();
    } catch (err) {
      toast.error('Failed to delete user');
    }
  };

  const approveCourse = async (courseId, approved) => {
    try {
      await api.put(`/admin/courses/${courseId}/approve`, { isApproved: approved });
      toast.success(approved ? 'Course approved' : 'Course rejected');
      fetchData();
    } catch (err) {
      toast.error('Failed to update course');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="dashboard-layout container">
      <Sidebar />
      <div className="dashboard-content">
        <div className="page-header">
          <h1>Admin Dashboard</h1>
          <p>Platform overview and management</p>
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid grid-4" style={{ marginBottom: 32 }}>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'rgba(108,99,255,0.15)', color: 'var(--primary)' }}><FiUsers /></div>
              <div className="stat-info"><h3>{stats.totalUsers}</h3><p>Total Users</p></div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'rgba(0,217,166,0.15)', color: 'var(--secondary)' }}><FiBookOpen /></div>
              <div className="stat-info"><h3>{stats.totalCourses}</h3><p>Total Courses</p></div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'rgba(255,183,77,0.15)', color: '#FFB74D' }}><FiTrendingUp /></div>
              <div className="stat-info"><h3>{stats.totalEnrollments}</h3><p>Enrollments</p></div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'rgba(255,107,107,0.15)', color: 'var(--accent)' }}><FiDollarSign /></div>
              <div className="stat-info"><h3>${stats.totalRevenue?.toFixed(2)}</h3><p>Revenue</p></div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="admin-tabs">
          <button className={`tab-btn ${tab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>Overview</button>
          <button className={`tab-btn ${tab === 'users' ? 'active' : ''}`} onClick={() => setTab('users')}>Users ({users.length})</button>
          <button className={`tab-btn ${tab === 'courses' ? 'active' : ''}`} onClick={() => setTab('courses')}>Courses ({courses.length})</button>
        </div>

        {/* Overview */}
        {tab === 'overview' && stats && (
          <div className="grid grid-2">
            <div className="glass-card" style={{padding: 24}}>
              <h3 style={{marginBottom: 16, fontWeight: 700}}>User Breakdown</h3>
              <div className="breakdown-list">
                <div className="breakdown-item">
                  <span>Students</span><strong>{stats.totalStudents}</strong>
                </div>
                <div className="breakdown-item">
                  <span>Instructors</span><strong>{stats.totalInstructors}</strong>
                </div>
                <div className="breakdown-item">
                  <span>Published Courses</span><strong>{stats.publishedCourses}</strong>
                </div>
              </div>
            </div>
            <div className="glass-card" style={{padding: 24}}>
              <h3 style={{marginBottom: 16, fontWeight: 700}}>Quick Stats</h3>
              <div className="breakdown-list">
                <div className="breakdown-item">
                  <span>Avg Courses/Instructor</span>
                  <strong>{stats.totalInstructors > 0 ? (stats.totalCourses / stats.totalInstructors).toFixed(1) : '0'}</strong>
                </div>
                <div className="breakdown-item">
                  <span>Avg Revenue/Course</span>
                  <strong>${stats.totalCourses > 0 ? (stats.totalRevenue / stats.totalCourses).toFixed(2) : '0'}</strong>
                </div>
                <div className="breakdown-item">
                  <span>Enrollment Rate</span>
                  <strong>{stats.totalUsers > 0 ? ((stats.totalEnrollments / stats.totalStudents) * 100).toFixed(0) : '0'}%</strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Users */}
        {tab === 'users' && (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id}>
                    <td><strong>{u.name}</strong></td>
                    <td>{u.email}</td>
                    <td>
                      <select
                        className="form-control"
                        value={u.role}
                        onChange={(e) => changeRole(u._id, e.target.value)}
                        style={{ padding: '6px 10px', fontSize: '0.8rem', width: 'auto' }}
                      >
                        <option value="student">Student</option>
                        <option value="instructor">Instructor</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => deleteUser(u._id)}>
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Courses */}
        {tab === 'courses' && (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Instructor</th>
                  <th>Status</th>
                  <th>Approved</th>
                  <th>Students</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map(c => (
                  <tr key={c._id}>
                    <td><strong>{c.title}</strong></td>
                    <td>{c.instructor?.name}</td>
                    <td>
                      <span className={`badge ${c.isPublished ? 'badge-success' : 'badge-warning'}`}>
                        {c.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${c.isApproved ? 'badge-success' : 'badge-danger'}`}>
                        {c.isApproved ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td>{c.enrollmentCount}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {!c.isApproved ? (
                          <button className="btn btn-primary btn-sm" onClick={() => approveCourse(c._id, true)}>
                            <FiCheck /> Approve
                          </button>
                        ) : (
                          <button className="btn btn-secondary btn-sm" onClick={() => approveCourse(c._id, false)}>
                            <FiX /> Revoke
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
