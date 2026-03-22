import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { toast } from '../components/Toast';
import Sidebar from '../components/Sidebar';
import { FiPlus, FiTrash2, FiSave } from 'react-icons/fi';
import './CourseForm.css';

const CATEGORIES = ['Web Development', 'Mobile Development', 'Data Science', 'Machine Learning',
  'DevOps', 'UI/UX Design', 'Cybersecurity', 'Cloud Computing', 'Programming Languages', 'Database', 'Other'];

const CourseForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState({
    title: '', description: '', category: 'Web Development', price: 0,
    level: 'Beginner', thumbnail: '', isPublished: false
  });
  const [lessons, setLessons] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const fetchCourse = async () => {
        try {
          const res = await api.get(`/courses/${id}`);
          const c = res.data.course;
          setForm({
            title: c.title, description: c.description, category: c.category,
            price: c.price, level: c.level, thumbnail: c.thumbnail || '', isPublished: c.isPublished
          });
          setLessons(c.lessons || []);
        } catch (err) {
          toast.error('Course not found');
          navigate('/instructor');
        }
      };
      fetchCourse();
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (isEdit) {
        await api.put(`/courses/${id}`, { ...form, lessons });
        toast.success('Course updated!');
      } else {
        const res = await api.post('/courses', form);
        const courseId = res.data.course._id;
        // Add lessons
        for (const lesson of lessons) {
          await api.post(`/courses/${courseId}/lessons`, lesson);
        }
        toast.success('Course created!');
      }
      navigate('/instructor');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save course');
    }
    setSaving(false);
  };

  const addLesson = () => {
    setLessons([...lessons, { title: '', content: '', videoUrl: '', duration: 0, order: lessons.length + 1 }]);
  };

  const updateLesson = (index, field, value) => {
    const updated = [...lessons];
    updated[index] = { ...updated[index], [field]: value };
    setLessons(updated);
  };

  const removeLesson = (index) => {
    setLessons(lessons.filter((_, i) => i !== index));
  };

  return (
    <div className="dashboard-layout container">
      <Sidebar />
      <div className="dashboard-content">
        <div className="page-header">
          <h1>{isEdit ? 'Edit Course' : 'Create New Course'}</h1>
          <p>{isEdit ? 'Update your course details and lessons' : 'Fill in the details to create a new course'}</p>
        </div>

        <form onSubmit={handleSubmit} className="course-form">
          {/* Course Details */}
          <div className="glass-card form-section">
            <h2>Course Details</h2>

            <div className="form-group">
              <label>Course Title *</label>
              <input
                type="text" className="form-control" placeholder="Enter course title"
                value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} required
              />
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                className="form-control" placeholder="Describe what students will learn"
                value={form.description} onChange={(e) => setForm({...form, description: e.target.value})}
                required rows={4}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category *</label>
                <select className="form-control" value={form.category}
                  onChange={(e) => setForm({...form, category: e.target.value})}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label>Level</label>
                <select className="form-control" value={form.level}
                  onChange={(e) => setForm({...form, level: e.target.value})}>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              <div className="form-group">
                <label>Price ($)</label>
                <input
                  type="number" className="form-control" min="0" step="0.01"
                  value={form.price} onChange={(e) => setForm({...form, price: parseFloat(e.target.value) || 0})}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Thumbnail URL</label>
              <input
                type="text" className="form-control" placeholder="https://example.com/image.jpg"
                value={form.thumbnail} onChange={(e) => setForm({...form, thumbnail: e.target.value})}
              />
            </div>

            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox" checked={form.isPublished}
                  onChange={(e) => setForm({...form, isPublished: e.target.checked})}
                />
                <span>Publish this course (make it visible to students)</span>
              </label>
            </div>
          </div>

          {/* Lessons */}
          <div className="glass-card form-section">
            <div className="section-title-row">
              <h2>Lessons ({lessons.length})</h2>
              <button type="button" className="btn btn-secondary btn-sm" onClick={addLesson}>
                <FiPlus /> Add Lesson
              </button>
            </div>

            {lessons.map((lesson, index) => (
              <div key={index} className="lesson-form-item">
                <div className="lesson-form-header">
                  <span className="lesson-num">Lesson {index + 1}</span>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => removeLesson(index)}>
                    <FiTrash2 />
                  </button>
                </div>
                <div className="form-row">
                  <div className="form-group" style={{flex: 2}}>
                    <input type="text" className="form-control" placeholder="Lesson title"
                      value={lesson.title} onChange={(e) => updateLesson(index, 'title', e.target.value)} required />
                  </div>
                  <div className="form-group" style={{flex: 1}}>
                    <input type="number" className="form-control" placeholder="Duration (min)"
                      value={lesson.duration} onChange={(e) => updateLesson(index, 'duration', parseInt(e.target.value) || 0)} />
                  </div>
                </div>
                <div className="form-group">
                  <input type="text" className="form-control" placeholder="Video URL (optional)"
                    value={lesson.videoUrl} onChange={(e) => updateLesson(index, 'videoUrl', e.target.value)} />
                </div>
                <div className="form-group">
                  <textarea className="form-control" placeholder="Lesson content (optional)"
                    value={lesson.content} onChange={(e) => updateLesson(index, 'content', e.target.value)} rows={2} />
                </div>
              </div>
            ))}

            {lessons.length === 0 && (
              <p style={{color: 'var(--text-muted)', textAlign: 'center', padding: 20}}>
                No lessons added yet. Click "Add Lesson" to start building your course content.
              </p>
            )}
          </div>

          <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
            <FiSave /> {saving ? 'Saving...' : isEdit ? 'Update Course' : 'Create Course'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CourseForm;
