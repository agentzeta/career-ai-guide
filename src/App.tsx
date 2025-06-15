
import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import SecurityWrapper from "./components/SecurityWrapper";

// Lazy load components for better performance
const Index = lazy(() => import("./pages/Index"));
const Auth = lazy(() => import("./pages/Auth"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const SkillAssessment = lazy(() => import("./pages/SkillAssessment"));
const GoalSelection = lazy(() => import("./pages/GoalSelection"));
const Onboarding = lazy(() => import("./pages/Onboarding"));
const ResumeBuilder = lazy(() => import("./pages/ResumeBuilder"));
const LearningPath = lazy(() => import("./pages/LearningPath"));
const LearningResources = lazy(() => import("./pages/LearningResources"));
const InterviewPractice = lazy(() => import("./pages/InterviewPractice"));
const JobsBrowser = lazy(() => import("./pages/JobsBrowser"));
const Internships = lazy(() => import("./pages/Internships"));
const CareerNotebook = lazy(() => import("./pages/CareerNotebook"));
const Community = lazy(() => import("./pages/Community"));
const Settings = lazy(() => import("./pages/Settings"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: (failureCount, error) => {
        // Don't retry on 4xx errors
        if (error && typeof error === 'object' && 'status' in error) {
          const status = (error as any).status;
          if (status >= 400 && status < 500) {
            return false;
          }
        }
        return failureCount < 3;
      },
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SecurityWrapper>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <BrowserRouter>
              <Suspense fallback={
                <div className="min-h-screen bg-white flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-8 h-8 border-2 border-gray-300 border-t-black rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-gray-600">Loading...</p>
                  </div>
                </div>
              }>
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
                  <Route path="/skills" element={
                    <ProtectedRoute>
                      <AppLayout>
                        <SkillAssessment />
                      </AppLayout>
                    </ProtectedRoute>
                  } />
                  <Route path="/goal-selection" element={
                    <ProtectedRoute>
                      <AppLayout>
                        <GoalSelection />
                      </AppLayout>
                    </ProtectedRoute>
                  } />
                  <Route path="/onboarding" element={
                    <ProtectedRoute>
                      <Onboarding />
                    </ProtectedRoute>
                  } />
                  <Route path="/resume" element={
                    <ProtectedRoute>
                      <AppLayout>
                        <ResumeBuilder />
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
                  <Route path="/learning-path" element={
                    <ProtectedRoute>
                      <AppLayout>
                        <LearningPath />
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
                  <Route path="/interview" element={
                    <ProtectedRoute>
                      <AppLayout>
                        <InterviewPractice />
                      </AppLayout>
                    </ProtectedRoute>
                  } />
                  <Route path="/interview-practice" element={
                    <ProtectedRoute>
                      <AppLayout>
                        <InterviewPractice />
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
                  <Route path="/internships" element={
                    <ProtectedRoute>
                      <AppLayout>
                        <Internships />
                      </AppLayout>
                    </ProtectedRoute>
                  } />
                  <Route path="/notebook" element={
                    <ProtectedRoute>
                      <AppLayout>
                        <CareerNotebook />
                      </AppLayout>
                    </ProtectedRoute>
                  } />
                  <Route path="/career-notebook" element={
                    <ProtectedRoute>
                      <AppLayout>
                        <CareerNotebook />
                      </AppLayout>
                    </ProtectedRoute>
                  } />
                  <Route path="/community" element={
                    <ProtectedRoute>
                      <AppLayout>
                        <Community />
                      </AppLayout>
                    </ProtectedRoute>
                  } />
                  <Route path="/settings" element={
                    <ProtectedRoute>
                      <AppLayout>
                        <Settings />
                      </AppLayout>
                    </ProtectedRoute>
                  } />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </TooltipProvider>
        </AuthProvider>
      </SecurityWrapper>
    </QueryClientProvider>
  );
}

export default App;
