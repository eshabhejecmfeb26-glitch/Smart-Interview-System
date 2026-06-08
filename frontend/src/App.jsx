import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';

// Public Pages
import Home from './pages/public/Home';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import About from './pages/public/About';
import Contact from './pages/public/Contact';

// Candidate Pages
import CandidateDashboard from './pages/candidate/Dashboard';
import CandidateProfile from './pages/candidate/Profile';
import CandidateJobs from './pages/candidate/Jobs';
import CandidateApplications from './pages/candidate/Applications';
import CandidateInterviewSchedule from './pages/candidate/InterviewSchedule';

// HR Pages
import HRDashboard from './pages/hr/Dashboard';
import HRJobs from './pages/hr/Jobs';
import HRApplications from './pages/hr/Applications';
import HRShortlist from './pages/hr/Shortlist';
import HRScheduleInterview from './pages/hr/ScheduleInterview';

// Interviewer Pages
import InterviewerDashboard from './pages/interviewer/Dashboard';
import InterviewerAssignedInterviews from './pages/interviewer/AssignedInterviews';
import InterviewerCandidateDetails from './pages/interviewer/CandidateDetails';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminRoles from './pages/admin/Roles';
import AdminReports from './pages/admin/Reports';
import AdminSettings from './pages/admin/Settings';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const AppContent = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="app">
      {isAuthenticated && <Navbar />}
      <main className='main-content'>
   <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Candidate Routes */}
        <Route
          path="/candidate/dashboard"
          element={
            <ProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/candidate/profile"
          element={
            <ProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/candidate/jobs"
          element={
            <ProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/candidate/applications"
          element={
            <ProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateApplications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/candidate/interviews"
          element={
            <ProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateInterviewSchedule />
            </ProtectedRoute>
          }
        />

        {/* HR Routes */}
        <Route
          path="/hr/dashboard"
          element={
            <ProtectedRoute allowedRoles={['HR']}>
              <HRDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/jobs"
          element={
            <ProtectedRoute allowedRoles={['HR']}>
              <HRJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/applications"
          element={
            <ProtectedRoute allowedRoles={['HR']}>
              <HRApplications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/shortlist"
          element={
            <ProtectedRoute allowedRoles={['HR']}>
              <HRShortlist />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/schedule"
          element={
            <ProtectedRoute allowedRoles={['HR']}>
              <HRScheduleInterview />
            </ProtectedRoute>
          }
        />

        {/* Interviewer Routes */}
        <Route
          path="/interviewer/dashboard"
          element={
            <ProtectedRoute allowedRoles={['INTERVIEWER']}>
              <InterviewerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/interviewer/interviews"
          element={
            <ProtectedRoute allowedRoles={['INTERVIEWER']}>
              <InterviewerAssignedInterviews />
            </ProtectedRoute>
          }
        />
        <Route
          path="/interviewer/candidates/:id"
          element={
            <ProtectedRoute allowedRoles={['INTERVIEWER']}>
              <InterviewerCandidateDetails />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/roles"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminRoles />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminReports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminSettings />
            </ProtectedRoute>
          }
        />

        {/* Default redirect based on role */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              {user?.role === 'ADMIN' && <Navigate to="/admin/dashboard" />}
              {user?.role === 'HR' && <Navigate to="/hr/dashboard" />}
              {user?.role === 'INTERVIEWER' && <Navigate to="/interviewer/dashboard" />}
              {user?.role === 'CANDIDATE' && <Navigate to="/candidate/dashboard" />}
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      </main>
   
      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
};

export default App;
