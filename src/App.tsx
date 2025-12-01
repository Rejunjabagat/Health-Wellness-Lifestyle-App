import { useState, useEffect } from 'react';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { Sidebar } from './components/Sidebar';
import { LogoutDialog } from './components/LogoutDialog';
import { UserDashboard } from './components/UserDashboard';
import { WorkoutTracker } from './components/WorkoutTracker';
import { MealTracker } from './components/MealTracker';
import { MoodTracker } from './components/MoodTracker';
import { BMICalculator } from './components/BMICalculator';
import { ProgressCharts } from './components/ProgressCharts';
import { HealthTips } from './components/HealthTips';
import { Profile } from './components/Profile';
import { AdminDashboard } from './components/AdminDashboard';
import { UserManagement } from './components/UserManagement';
import { AdminHealthTips } from './components/AdminHealthTips';
import { isAuthenticated, logout, getUserRole } from './utils/auth';

export default function App() {
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [userRole, setUserRole] = useState<string>('user');

  useEffect(() => {
    // Check if user is already logged in
    if (isAuthenticated()) {
      setIsLoggedIn(true);
      setUserRole(getUserRole());
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setUserRole(getUserRole());
    setCurrentView('dashboard');
  };

  const handleRegisterSuccess = () => {
    setAuthView('login');
    alert('Registration successful! Please log in.');
  };

  const handleLogoutClick = () => {
    setShowLogoutDialog(true);
  };

  const handleLogoutConfirm = async () => {
    try {
      await logout();
      setIsLoggedIn(false);
      setShowLogoutDialog(false);
      setCurrentView('dashboard');
      setAuthView('login');
    } catch (error) {
      console.error('Logout error:', error);
      alert('Failed to logout. Please try again.');
    }
  };

  const handleLogoutCancel = () => {
    setShowLogoutDialog(false);
  };

  const handleNavigate = (view: string) => {
    setCurrentView(view);
  };

  // If not logged in, show auth screens
  if (!isLoggedIn) {
    return (
      <>
        {authView === 'login' ? (
          <Login
            onLoginSuccess={handleLoginSuccess}
            onSwitchToRegister={() => setAuthView('register')}
          />
        ) : (
          <Register
            onRegisterSuccess={handleRegisterSuccess}
            onSwitchToLogin={() => setAuthView('login')}
          />
        )}
      </>
    );
  }

  // Main app with sidebar
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        currentView={currentView}
        onNavigate={handleNavigate}
        onLogout={handleLogoutClick}
        isAdmin={userRole === 'admin'}
      />

      {/* Main Content - with left padding to account for sidebar */}
      <div className="flex-1 ml-16 transition-all duration-300">
        {currentView === 'dashboard' && <UserDashboard />}
        {currentView === 'workouts' && <WorkoutTracker />}
        {currentView === 'meals' && <MealTracker />}
        {currentView === 'mood' && <MoodTracker />}
        {currentView === 'bmi' && <BMICalculator />}
        {currentView === 'progress' && <ProgressCharts />}
        {currentView === 'tips' && <HealthTips />}
        {currentView === 'profile' && <Profile />}
        {currentView === 'admin-dashboard' && <AdminDashboard />}
        {currentView === 'admin-users' && <UserManagement />}
        {currentView === 'admin-tips' && <AdminHealthTips />}
      </div>

      {/* Logout Confirmation Dialog */}
      <LogoutDialog
        isOpen={showLogoutDialog}
        onConfirm={handleLogoutConfirm}
        onCancel={handleLogoutCancel}
      />
    </div>
  );
}
