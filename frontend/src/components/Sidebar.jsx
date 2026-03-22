import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiGrid, FiBookOpen, FiPlusCircle, FiUsers, FiDollarSign, FiSettings, FiCheckCircle, FiBarChart2 } from 'react-icons/fi';
import './Sidebar.css';

const Sidebar = () => {
  const { user } = useAuth();

  const studentLinks = [
    { to: '/dashboard', icon: <FiGrid />, label: 'Dashboard' },
    { to: '/dashboard/courses', icon: <FiBookOpen />, label: 'My Courses' },
    { to: '/dashboard/payments', icon: <FiDollarSign />, label: 'Payment History' },
  ];

  const instructorLinks = [
    { to: '/instructor', icon: <FiGrid />, label: 'Dashboard' },
    { to: '/instructor/courses', icon: <FiBookOpen />, label: 'My Courses' },
    { to: '/instructor/create', icon: <FiPlusCircle />, label: 'Create Course' },
  ];

  const adminLinks = [
    { to: '/admin', icon: <FiGrid />, label: 'Dashboard' },
    { to: '/admin/users', icon: <FiUsers />, label: 'Users' },
    { to: '/admin/courses', icon: <FiBookOpen />, label: 'Courses' },
    { to: '/admin/payments', icon: <FiDollarSign />, label: 'Payments' },
  ];

  const getLinks = () => {
    if (user?.role === 'admin') return adminLinks;
    if (user?.role === 'instructor') return instructorLinks;
    return studentLinks;
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="sidebar-name">{user?.name}</p>
          <span className={`role-badge role-${user?.role}`}>{user?.role}</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {getLinks().map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/dashboard' || link.to === '/instructor' || link.to === '/admin'}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <NavLink to="/profile" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
          <FiSettings />
          <span>Settings</span>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
