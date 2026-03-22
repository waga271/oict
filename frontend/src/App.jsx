import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import StudentDashboard from './pages/StudentDashboard';
import InstructorDashboard from './pages/InstructorDashboard';
import CourseForm from './pages/CourseForm';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

import './index.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Header />
        <Toast />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />

          {/* Student Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute roles={['student', 'instructor', 'admin']}>
              <StudentDashboard />
            </ProtectedRoute>
          } />

          {/* Instructor Routes */}
          <Route path="/instructor" element={
            <ProtectedRoute roles={['instructor', 'admin']}>
              <InstructorDashboard />
            </ProtectedRoute>
          } />
          <Route path="/instructor/create" element={
            <ProtectedRoute roles={['instructor', 'admin']}>
              <CourseForm />
            </ProtectedRoute>
          } />
          <Route path="/instructor/edit/:id" element={
            <ProtectedRoute roles={['instructor', 'admin']}>
              <CourseForm />
            </ProtectedRoute>
          } />

          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute roles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />

          {/* Profile */}
          <Route path="/profile" element={
            <ProtectedRoute roles={['student', 'instructor', 'admin']}>
              <Profile />
            </ProtectedRoute>
          } />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </AuthProvider>
    </Router>
  );
}

export default App;
