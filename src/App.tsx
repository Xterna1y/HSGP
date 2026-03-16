import React, { useEffect } from 'react';
import { useStore } from './store/useStore';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layout/MainLayout';
import { LoginPage } from './pages/LoginPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { Dashboard } from './pages/Dashboard';
import { AcademicGoalPage } from './pages/AcademicGoalPage';
import { ReflectionJournalPage } from './pages/ReflectionJournalPage';
import { LeadershipChallengePage } from './pages/LeadershipChallengePage';
import { WellbeingTrackerPage } from './pages/WellbeingTrackerPage';
import { AdvisorView } from './pages/AdvisorView';
import { AdminDashboard } from './pages/AdminDashboard';
import { ProfilePage } from './pages/ProfilePage';
import { UserManagementPage } from './pages/UserManagementPage';

const App: React.FC = () => {
  const initialize = useStore((state) => state.initialize);

   useEffect(() => {
    initialize();
  }, [initialize]);
  return (
    <Router>
      <Routes>

        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* Layout routes */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/goals" element={<AcademicGoalPage />} />
          <Route path="/journal" element={<ReflectionJournalPage />} />
          <Route path="/challenges" element={<LeadershipChallengePage />} />
          <Route path="/wellbeing" element={<WellbeingTrackerPage />} />
          <Route path="/advisor" element={<AdvisorView />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/users" element={<UserManagementPage />} />
        </Route>

        {/* Default redirect */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </Router>
  );
};

export default App;