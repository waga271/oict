import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { toast } from '../components/Toast';
import LoadingSpinner from '../components/LoadingSpinner';
import { FiStar, FiUsers, FiBookOpen, FiClock, FiDollarSign, FiPlay, FiCheck, FiSend } from 'react-icons/fi';
import './CourseDetail.css';

const CourseDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [comments, setComments] = useState([]);
  const [enrolled, setEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [commentForm, setCommentForm] = useState({ text: '', rating: 5 });
  const [activeLesson, setActiveLesson] = useState(null);

  useEffect(() => {
    fetchCourse();
    fetchComments();
    if (user) checkEnrollment();
  }, [id, user]);

  const fetchCourse = async () => {
    try {
      const res = await api.get(`/courses/${id}`);
      setCourse(res.data.course);
      if (res.data.course.lessons?.length > 0) {
        setActiveLesson(res.data.course.lessons[0]);
      }
    } catch (err) {
      toast.error('Course not found');
      navigate('/courses');
    }
    setLoading(false);
  };

  const fetchComments = async () => {
    try {
      const res = await api.get(`/comments/course/${id}`);
      setComments(res.data.comments);
    } catch (err) {}
  };

  const checkEnrollment = async () => {
    try {
      const res = await api.get(`/enrollments/check/${id}`);
      setEnrolled(res.data.enrolled);
    } catch (err) {}
  };

  const handleEnroll = async () => {
    if (!user) { navigate('/login'); return; }
    setEnrolling(true);
    try {
      if (course.price > 0) {
        await api.post('/payments', { courseId: id });
      } else {
        await api.post('/enrollments', { courseId: id });
      }
      setEnrolled(true);
      toast.success('Successfully enrolled!');
      fetchCourse();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Enrollment failed');
    }
    setEnrolling(false);
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    try {
      await api.post('/comments', { courseId: id, ...commentForm });
      toast.success('Review submitted!');
      setCommentForm({ text: '', rating: 5 });
      fetchComments();
      fetchCourse();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!course) return null;

  return (
    <div className="course-detail page">
      <div className="container">
        {/* Header */}
        <div className="cd-header glass-card animate-fade-in">
          <div className="cd-header-content">
            <div className="cd-breadcrumb">
              <span>{course.category}</span> • <span>{course.level}</span>
            </div>
            <h1>{course.title}</h1>
            <p className="cd-description">{course.description}</p>

            <div className="cd-meta">
              <div className="cd-instructor">
                <div className="instructor-avatar">
                  {course.instructor?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <span className="instructor-label">Instructor</span>
                  <strong>{course.instructor?.name}</strong>
                </div>
              </div>

              <div className="cd-stats">
                <div className="cd-stat"><FiStar className="star-icon" /> {course.rating > 0 ? course.rating.toFixed(1) : 'New'} ({course.totalRatings})</div>
                <div className="cd-stat"><FiUsers /> {course.enrollmentCount} students</div>
                <div className="cd-stat"><FiBookOpen /> {course.lessons?.length || 0} lessons</div>
              </div>
            </div>
          </div>

          <div className="cd-enroll-card">
            <div className="cd-price">
              {course.price === 0 ? 'Free' : `$${course.price.toFixed(2)}`}
            </div>
            {enrolled ? (
              <div className="enrolled-badge">
                <FiCheck /> Enrolled
              </div>
            ) : (
              <button
                className="btn btn-primary btn-lg"
                style={{ width: '100%' }}
                onClick={handleEnroll}
                disabled={enrolling}
              >
                {enrolling ? 'Processing...' : course.price > 0 ? 'Buy & Enroll' : 'Enroll Free'}
              </button>
            )}
            <ul className="cd-features">
              <li><FiPlay /> {course.lessons?.length || 0} video lessons</li>
              <li><FiClock /> Lifetime access</li>
              <li><FiBookOpen /> Certificate of completion</li>
            </ul>
          </div>
        </div>

        {/* Content */}
        <div className="cd-body">
          {/* Lessons */}
          <div className="cd-lessons">
            <h2>Course Content</h2>
            <div className="lessons-list">
              {course.lessons?.length > 0 ? course.lessons.map((lesson, i) => (
                <div
                  key={lesson._id}
                  className={`lesson-item glass-card ${activeLesson?._id === lesson._id ? 'active' : ''}`}
                  onClick={() => setActiveLesson(lesson)}
                >
                  <div className="lesson-number">{i + 1}</div>
                  <div className="lesson-info">
                    <h4>{lesson.title}</h4>
                    {lesson.duration > 0 && <span>{lesson.duration} min</span>}
                  </div>
                  {enrolled && <FiPlay className="lesson-play" />}
                </div>
              )) : (
                <p className="no-lessons">No lessons yet</p>
              )}
            </div>

            {/* Active Lesson Content */}
            {activeLesson && enrolled && (
              <div className="lesson-content glass-card">
                <h3>{activeLesson.title}</h3>
                {activeLesson.videoUrl && (
                  <div className="lesson-video">
                    <p>📹 Video: {activeLesson.videoUrl}</p>
                  </div>
                )}
                {activeLesson.content && <p>{activeLesson.content}</p>}
              </div>
            )}
          </div>

          {/* Reviews */}
          <div className="cd-reviews">
            <h2>Reviews ({comments.length})</h2>

            {user && enrolled && (
              <form className="review-form glass-card" onSubmit={handleComment}>
                <div className="rating-select">
                  {[1,2,3,4,5].map(star => (
                    <button
                      key={star}
                      type="button"
                      className={`star-btn ${star <= commentForm.rating ? 'filled' : ''}`}
                      onClick={() => setCommentForm({...commentForm, rating: star})}
                    >
                      <FiStar />
                    </button>
                  ))}
                </div>
                <textarea
                  className="form-control"
                  placeholder="Write your review..."
                  value={commentForm.text}
                  onChange={(e) => setCommentForm({...commentForm, text: e.target.value})}
                  required
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  <FiSend /> Submit Review
                </button>
              </form>
            )}

            <div className="reviews-list">
              {comments.length > 0 ? comments.map(comment => (
                <div key={comment._id} className="review-item glass-card">
                  <div className="review-header">
                    <div className="review-user">
                      <div className="instructor-avatar small">
                        {comment.user?.name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <strong>{comment.user?.name}</strong>
                        <div className="stars small">
                          {[1,2,3,4,5].map(s => (
                            <FiStar key={s} className={s <= comment.rating ? 'filled-star' : ''} />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="review-date">
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p>{comment.text}</p>
                </div>
              )) : (
                <p className="no-reviews">No reviews yet. Be the first to review!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
