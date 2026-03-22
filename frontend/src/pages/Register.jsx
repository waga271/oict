import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from '../components/Toast';
import { FiUser, FiMail, FiLock, FiArrowRight } from 'react-icons/fi';
import './Auth.css';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'student' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const data = await register(form.name, form.email, form.password, form.role);
      toast.success(`Welcome, ${data.user.name}! Account created successfully.`);
      if (data.user.role === 'instructor') navigate('/instructor');
      else navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-container glass-card animate-fade-in">
        <div className="auth-header">
          <h1>Create Account</h1>
          <p>Start your learning journey today</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <div className="input-icon">
              <FiUser />
              <input
                type="text"
                className="form-control"
                placeholder="John Doe"
                value={form.name}
                onChange={(e) => setForm({...form, name: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <div className="input-icon">
              <FiMail />
              <input
                type="email"
                className="form-control"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({...form, email: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>I want to</label>
            <div className="role-selector">
              <button
                type="button"
                className={`role-option ${form.role === 'student' ? 'active' : ''}`}
                onClick={() => setForm({...form, role: 'student'})}
              >
                <span className="role-emoji">🎓</span>
                <span>Learn</span>
              </button>
              <button
                type="button"
                className={`role-option ${form.role === 'instructor' ? 'active' : ''}`}
                onClick={() => setForm({...form, role: 'instructor'})}
              >
                <span className="role-emoji">👨‍🏫</span>
                <span>Teach</span>
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-icon">
              <FiLock />
              <input
                type="password"
                className="form-control"
                placeholder="At least 6 characters"
                value={form.password}
                onChange={(e) => setForm({...form, password: e.target.value})}
                required
                minLength={6}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <div className="input-icon">
              <FiLock />
              <input
                type="password"
                className="form-control"
                placeholder="Confirm your password"
                value={form.confirmPassword}
                onChange={(e) => setForm({...form, confirmPassword: e.target.value})}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'} <FiArrowRight />
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
