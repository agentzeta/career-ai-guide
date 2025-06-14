
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, loading, needsOnboarding } = useAuth();
  const location = useLocation();

  console.log('ProtectedRoute - Loading:', loading, 'User:', !!user, 'Needs onboarding:', needsOnboarding, 'Path:', location.pathname);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-gray-300 border-t-black rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Setting up your experience...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  // Prevent infinite redirects by checking current path
  const isOnOnboardingPage = location.pathname === '/onboarding';
  const isOnSkillsPage = location.pathname === '/skills';
  const isOnGoalSelectionPage = location.pathname === '/goal-selection';

  // Redirect to onboarding if needed (except if already on onboarding, skills, or goal selection page)
  if (needsOnboarding && !isOnOnboardingPage && !isOnSkillsPage && !isOnGoalSelectionPage) {
    return <Navigate to="/onboarding" replace />;
  }

  // If user completed onboarding but is still on onboarding page, redirect to skills
  if (!needsOnboarding && isOnOnboardingPage) {
    return <Navigate to="/skills" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
