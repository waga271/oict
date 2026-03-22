import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { toast } from '../components/Toast';
import { FiUser, FiMail, FiSave } from 'react-icons/fi';
import './Profile.css';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    avatar: user?.avatar || ''
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.put('/auth/profile', form);
      updateUser(res.data.user);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error('Failed to update profile');
    }
    setSaving(false);
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 600 }}>
        <div className="page-header">
          <h1>Profile Settings</h1>
          <p>Manage your account information</p>
        </div>

        <div className="profile-card glass-card animate-fade-in">
          <div className="profile-avatar">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} />
            ) : (
              <div className="avatar-placeholder">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
            )}
            <span className={`role-badge role-${user?.role}`}>{user?.role}</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text" className="form-control"
                value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" className="form-control" value={user?.email || ''} disabled />
              <small style={{color: 'var(--text-muted)', fontSize: '0.8rem'}}>Email cannot be changed</small>
            </div>

            <div className="form-group">
              <label>Bio</label>
              <textarea
                className="form-control" placeholder="Tell us about yourself..."
                value={form.bio} onChange={(e) => setForm({...form, bio: e.target.value})}
                rows={3}
              />
            </div>

            <div className="form-group">
              <label>Avatar URL</label>
              <input
                type="text" className="form-control" placeholder="https://example.com/avatar.jpg"
                value={form.avatar} onChange={(e) => setForm({...form, avatar: e.target.value})}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{width: '100%'}} disabled={saving}>
              <FiSave /> {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
