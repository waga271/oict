import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">
              <div className="logo-icon">E</div>
              <span className="logo-text">Edu<span className="logo-highlight">MERN</span></span>
            </div>
            <p>Empowering learners worldwide with high-quality online education. Learn, grow, and succeed with expert-led courses.</p>
            <div className="social-links">
              <a href="https://github.com/waga271" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a>
              <a href="#" aria-label="Twitter"><FiTwitter /></a>
              <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
              <a href="#" aria-label="Email"><FiMail /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Platform</h4>
            <Link to="/courses">Browse Courses</Link>
            <Link to="/register">Become Instructor</Link>
            <Link to="/register">Get Started</Link>
          </div>

          <div className="footer-links">
            <h4>Categories</h4>
            <Link to="/courses?category=Web Development">Web Development</Link>
            <Link to="/courses?category=Data Science">Data Science</Link>
            <Link to="/courses?category=Mobile Development">Mobile Development</Link>
            <Link to="/courses?category=UI/UX Design">UI/UX Design</Link>
          </div>

          <div className="footer-links">
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Contact Us</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} EduMERN. All rights reserved. Built with MERN Stack by <a href="https://github.com/waga271" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: '600' }}>waga271</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
