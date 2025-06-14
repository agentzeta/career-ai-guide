
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from '@/contexts/AuthContext';
import { SecurityProvider } from '@/components/security/SecurityProvider';
import { Toaster } from "@/components/ui/toaster";
import ProtectedRoute from '@/components/ProtectedRoute';
import AppLayout from '@/components/AppLayout';

// Pages
import Index from '@/pages/Index';
import Auth from '@/pages/Auth';
import Dashboard from '@/pages/Dashboard';
import SkillAssessment from '@/pages/SkillAssessment';
import LearningPath from '@/pages/LearningPath';
import InterviewPractice from '@/pages/InterviewPractice';
import LearningResources from '@/pages/LearningResources';
import JobsBrowser from '@/pages/JobsBrowser';
import ResumeBuilder from '@/pages/ResumeBuilder';
import Onboarding from '@/pages/Onboarding';
import GoalSelection from '@/pages/GoalSelection';
import NotFound from '@/pages/NotFound';

import './App.css';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SecurityProvider>
        <AuthProvider>
          <Router>
            <div className="min-h-screen bg-background font-sans antialiased">
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<Index />} />
                <Route path="/auth" element={<Auth />} />
                
                {/* Protected routes with AppLayout */}
                <Route path="/dashboard" element={
                  <ProtectedRoute>
                    <AppLayout>
                      <Dashboard />
                    </AppLayout>
                  </ProtectedRoute>
                } />
                <Route path="/skills" element={
                  <ProtectedRoute>
                    <AppLayout>
                      <SkillAssessment />
                    </AppLayout>
                  </ProtectedRoute>
                } />
                <Route path="/learning-path" element={
                  <ProtectedRoute>
                    <AppLayout>
                      <LearningPath />
                    </AppLayout>
                  </ProtectedRoute>
                } />
                <Route path="/interview" element={
                  <ProtectedRoute>
                    <AppLayout>
                      <InterviewPractice />
                    </AppLayout>
                  </ProtectedRoute>
                } />
                <Route path="/learning-resources" element={
                  <ProtectedRoute>
                    <AppLayout>
                      <LearningResources />
                    </AppLayout>
                  </ProtectedRoute>
                } />
                <Route path="/jobs" element={
                  <ProtectedRoute>
                    <AppLayout>
                      <JobsBrowser />
                    </AppLayout>
                  </ProtectedRoute>
                } />
                
                {/* Resume builder without AppLayout for full-screen experience */}
                <Route path="/resume-builder" element={
                  <ProtectedRoute>
                    <ResumeBuilder />
                  </ProtectedRoute>
                } />
                
                <Route path="/onboarding" element={
                  <ProtectedRoute>
                    <Onboarding />
                  </ProtectedRoute>
                } />
                <Route path="/goal-selection" element={
                  <ProtectedRoute>
                    <GoalSelection />
                  </ProtectedRoute>
                } />
                
                {/* Fallback routes */}
                <Route path="/404" element={<NotFound />} />
                <Route path="*" element={<Navigate to="/404" replace />} />
              </Routes>
              <Toaster />
            </div>
          </Router>
        </AuthProvider>
      </SecurityProvider>
    </QueryClientProvider>
  );
}

export default App;
