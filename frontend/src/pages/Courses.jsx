import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import CourseCard from '../components/CourseCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { FiSearch, FiFilter } from 'react-icons/fi';
import './Courses.css';

const CATEGORIES = ['All', 'Web Development', 'Mobile Development', 'Data Science', 'Machine Learning',
  'DevOps', 'UI/UX Design', 'Cybersecurity', 'Cloud Computing', 'Programming Languages', 'Database', 'Other'];

const Courses = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || 'All',
    level: searchParams.get('level') || '',
    sort: 'newest',
    page: 1
  });

  useEffect(() => {
    fetchCourses();
  }, [filters.category, filters.level, filters.sort, filters.page]);

  useEffect(() => {
    const s = searchParams.get('search');
    const c = searchParams.get('category');
    if (s) setFilters(prev => ({ ...prev, search: s }));
    if (c) setFilters(prev => ({ ...prev, category: c }));
  }, [searchParams]);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.category && filters.category !== 'All') params.append('category', filters.category);
      if (filters.level) params.append('level', filters.level);
      if (filters.sort === 'price_asc') params.append('sort', 'price_asc');
      if (filters.sort === 'price_desc') params.append('sort', 'price_desc');
      if (filters.sort === 'rating') params.append('sort', 'rating');
      if (filters.sort === 'popular') params.append('sort', 'popular');
      params.append('page', filters.page);
      params.append('limit', '12');

      const res = await api.get(`/courses?${params.toString()}`);
      setCourses(res.data.courses);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error('Failed to fetch courses');
    }
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCourses();
  };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>Explore Courses</h1>
          <p>Discover courses that match your interests and skill level</p>
        </div>

        {/* Search & Filters */}
        <div className="courses-filters glass-card">
          <form className="filter-search" onSubmit={handleSearch}>
            <FiSearch />
            <input
              type="text"
              placeholder="Search courses..."
              value={filters.search}
              onChange={(e) => setFilters({...filters, search: e.target.value})}
            />
            <button type="submit" className="btn btn-primary btn-sm">Search</button>
          </form>

          <div className="filter-row">
            <div className="filter-group">
              <label>Category</label>
              <select
                className="form-control"
                value={filters.category}
                onChange={(e) => setFilters({...filters, category: e.target.value, page: 1})}
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label>Level</label>
              <select
                className="form-control"
                value={filters.level}
                onChange={(e) => setFilters({...filters, level: e.target.value, page: 1})}
              >
                <option value="">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Sort By</label>
              <select
                className="form-control"
                value={filters.sort}
                onChange={(e) => setFilters({...filters, sort: e.target.value, page: 1})}
              >
                <option value="newest">Newest</option>
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <LoadingSpinner />
        ) : courses.length > 0 ? (
          <>
            <p className="results-count">{pagination.total} course{pagination.total !== 1 ? 's' : ''} found</p>
            <div className="grid grid-4">
              {courses.map(course => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="pagination">
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    className={`pagination-btn ${filters.page === page ? 'active' : ''}`}
                    onClick={() => setFilters({...filters, page})}
                  >
                    {page}
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <div className="icon">🔍</div>
            <h3>No courses found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
