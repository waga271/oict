import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiBookOpen, FiUsers, FiAward, FiPlay, FiStar } from 'react-icons/fi';
import api from '../utils/api';
import CourseCard from '../components/CourseCard';
import './Home.css';

const Home = () => {
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get('/courses?limit=4&sort=popular');
        setFeaturedCourses(res.data.courses);
      } catch (err) {
        console.error('Failed to load courses');
      }
      setLoading(false);
    };
    fetchFeatured();
  }, []);

  const categories = [
    { name: 'Web Development', icon: '🌐', color: '#6C63FF' },
    { name: 'Data Science', icon: '📊', color: '#00D9A6' },
    { name: 'Mobile Development', icon: '📱', color: '#FF6B6B' },
    { name: 'Machine Learning', icon: '🤖', color: '#FFB74D' },
    { name: 'UI/UX Design', icon: '🎨', color: '#E040FB' },
    { name: 'Cloud Computing', icon: '☁️', color: '#40C4FF' },
    { name: 'Cybersecurity', icon: '🔒', color: '#69F0AE' },
    { name: 'DevOps', icon: '⚙️', color: '#FF8A65' },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content animate-fade-in">
            <div className="hero-badge">
              <FiPlay /> New courses added weekly
            </div>
            <h1>Master New Skills with <span className="gradient-text">Expert-Led</span> Online Courses</h1>
            <p>Join thousands of learners worldwide. Access high-quality courses taught by industry professionals and advance your career today.</p>
            <div className="hero-actions">
              <Link to="/courses" className="btn btn-primary btn-lg">
                Explore Courses <FiArrowRight />
              </Link>
              <Link to="/register" className="btn btn-secondary btn-lg">
                Start Teaching
              </Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>10K+</strong>
                <span>Active Learners</span>
              </div>
              <div className="hero-stat">
                <strong>500+</strong>
                <span>Courses</span>
              </div>
              <div className="hero-stat">
                <strong>4.8</strong>
                <span>Avg Rating</span>
              </div>
            </div>
          </div>
          <div className="hero-visual animate-fade-in">
            <div className="hero-card-stack">
              <div className="hero-floating-card card-1">
                <FiBookOpen />
                <div>
                  <strong>150+ Lessons</strong>
                  <span>Video & Interactive</span>
                </div>
              </div>
              <div className="hero-floating-card card-2">
                <FiAward />
                <div>
                  <strong>Certificates</strong>
                  <span>On Completion</span>
                </div>
              </div>
              <div className="hero-floating-card card-3">
                <FiStar />
                <div>
                  <strong>Top Rated</strong>
                  <span>4.9/5 Average</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-glow"></div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Browse <span className="gradient-text">Categories</span></h2>
            <p>Explore our diverse range of course categories</p>
          </div>
          <div className="categories-grid">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={`/courses?category=${encodeURIComponent(cat.name)}`}
                className="category-card glass-card"
              >
                <span className="category-icon" style={{ background: `${cat.color}20`, color: cat.color }}>
                  {cat.icon}
                </span>
                <h3>{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Featured <span className="gradient-text">Courses</span></h2>
              <p>Hand-picked courses to get you started</p>
            </div>
            <Link to="/courses" className="btn btn-secondary">
              View All <FiArrowRight />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="skeleton" style={{ height: 360, borderRadius: 16 }} />
              ))}
            </div>
          ) : featuredCourses.length > 0 ? (
            <div className="grid grid-4">
              {featuredCourses.map(course => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="icon">📚</div>
              <h3>No courses yet</h3>
              <p>Be the first instructor to create a course!</p>
              <Link to="/register" className="btn btn-primary">Get Started</Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-card glass-card">
            <div className="cta-content">
              <h2>Ready to Start <span className="gradient-text">Learning?</span></h2>
              <p>Join our community of learners and get access to expert-led courses, interactive content, and a supportive learning environment.</p>
              <div className="cta-actions">
                <Link to="/register" className="btn btn-primary btn-lg">
                  Create Free Account <FiArrowRight />
                </Link>
              </div>
            </div>
            <div className="cta-decorations">
              <div className="cta-circle c1"></div>
              <div className="cta-circle c2"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
