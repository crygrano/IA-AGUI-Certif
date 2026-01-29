import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import InstructorDashboard from './pages/InstructorDashboard';
import Catalog from './pages/Catalog';
import CoursePlayer from './pages/CoursePlayer';
import ToolsLibrary from './pages/ToolsLibrary';
import FinalProject from './pages/FinalProject';
import LoginPage from './pages/LoginPage';
import { User } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  // Protected Route Wrapper
  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Redirect Logic based on Role if user visits root
  const getHomeRoute = () => {
    if (user.role === 'admin') return '/admin';
    if (user.role === 'instructor') return '/instructor';
    return '/student';
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout user={user} onLogout={handleLogout} />}>
          {/* Default Redirect */}
          <Route index element={<Navigate to={getHomeRoute()} replace />} />

          {/* Role Based Dashboards */}
          <Route path="student" element={user.role === 'student' ? <Dashboard /> : <Navigate to={getHomeRoute()} />} />
          <Route path="instructor" element={user.role === 'instructor' ? <InstructorDashboard /> : <Navigate to={getHomeRoute()} />} />
          <Route path="admin" element={user.role === 'admin' ? <AdminDashboard /> : <Navigate to={getHomeRoute()} />} />

          {/* Shared Routes */}
          <Route path="catalogue" element={<Catalog />} />
          <Route path="course/:id" element={<CoursePlayer />} />
          <Route path="tools" element={<ToolsLibrary />} />
          
          {/* Student Specific */}
          <Route path="project" element={user.role === 'student' ? <FinalProject /> : <Navigate to={getHomeRoute()} />} />
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;