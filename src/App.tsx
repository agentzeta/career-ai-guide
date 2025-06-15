
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { SecurityProvider } from '@/components/security/SecurityProvider';
import ProtectedRoute from '@/components/ProtectedRoute';
import AppLayout from '@/components/AppLayout';
import Index from './pages/Index';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import SkillAssessment from './pages/SkillAssessment';
import LearningPath from './pages/LearningPath';
import InterviewPractice from './pages/InterviewPractice';
import ResumeBuilder from './pages/ResumeBuilder';
import JobsBrowser from './pages/JobsBrowser';
import LearningResources from './pages/LearningResources';
import CareerNotebook from './pages/CareerNotebook';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <SecurityProvider>
        <AuthProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/skills" element={<SkillAssessment />} />
                <Route path="/learning-path" element={<LearningPath />} />
                <Route path="/interview" element={<InterviewPractice />} />
                <Route path="/resume-builder" element={<ResumeBuilder />} />
                <Route path="/jobs" element={<JobsBrowser />} />
                <Route path="/learning-resources" element={<LearningResources />} />
                <Route path="/career-notebook" element={<CareerNotebook />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </SecurityProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
