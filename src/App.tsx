import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { SecurityProvider } from "@/components/security/SecurityProvider";
import ProtectedRoute from "@/components/ProtectedRoute";
import AppLayout from "@/components/AppLayout";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Onboarding from "./pages/Onboarding";
import GoalSelection from "./pages/GoalSelection";
import LearningPath from "./pages/LearningPath";
import SkillAssessment from "./pages/SkillAssessment";
import InterviewPractice from "./pages/InterviewPractice";
import LearningResources from "./pages/LearningResources";
import NotFound from "./pages/NotFound";
import JobsBrowser from "./pages/JobsBrowser";
import ResumeBuilder from "./pages/ResumeBuilder";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <SecurityProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <AppLayout>
                    <Dashboard />
                  </AppLayout>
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
              <Route path="/learning-path" element={
                <ProtectedRoute>
                  <AppLayout>
                    <LearningPath />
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
              <Route path="/resume-builder" element={
                <ProtectedRoute>
                  <AppLayout>
                    <ResumeBuilder />
                  </AppLayout>
                </ProtectedRoute>
              } />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </SecurityProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
