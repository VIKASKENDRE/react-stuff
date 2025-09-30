import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import FestivalListing from './pages/FestivalListing';
import ContestDetail from './pages/ContestDetail';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Dashboard from './pages/user/Dashboard';
import SubmissionForm from './pages/submission/SubmissionForm';
import Results from './pages/Results';
import About from './pages/static/About';
import HowItWorks from './pages/static/HowItWorks';
import Contact from './pages/static/Contact';
import Privacy from './pages/static/Privacy';
import Terms from './pages/static/Terms';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
        {/* Public Pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/festivals" element={<FestivalListing />} />
        <Route path="/festival/:festivalId" element={<FestivalListing />} />
        <Route path="/contest/:contestId" element={<ContestDetail />} />
        <Route path="/results" element={<Results />} />
        <Route path="/results/:festivalId" element={<Results />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* User Dashboard - Protected Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/submit/:contestId" element={
          <ProtectedRoute>
            <SubmissionForm />
          </ProtectedRoute>
        } />

        {/* Static Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />

        {/* Admin Panel - Protected Admin Routes */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={
          <ProtectedRoute requireAdmin={true}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/festivals" element={
          <ProtectedRoute requireAdmin={true}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/submissions" element={
          <ProtectedRoute requireAdmin={true}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/results" element={
          <ProtectedRoute requireAdmin={true}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;