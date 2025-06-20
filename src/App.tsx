
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { SecurityProvider } from "@/contexts/SecurityContext";
import SecurityWrapper from "@/components/SecurityWrapper";
import AppLayout from "@/components/AppLayout";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import SkillAssessment from "./pages/SkillAssessment";
import LearningPath from "./pages/LearningPath";
import LearningResources from "./pages/LearningResources";
import ResumeBuilder from "./pages/ResumeBuilder";
import InterviewPractice from "./pages/InterviewPractice";
import JobsBrowser from "./pages/JobsBrowser";
import Community from "./pages/Community";
import Internships from "./pages/Internships";
import CareerNotebook from "./pages/CareerNotebook";
import Settings from "./pages/Settings";
import Auth from "./pages/Auth";
import Onboarding from "./pages/Onboarding";
import GoalSelection from "./pages/GoalSelection";
import NotFound from "./pages/NotFound";
import Blog from "./pages/Blog";
import Resources from "./pages/Resources";
import AdminDashboard from "./pages/AdminDashboard";
import HelpSupport from "./pages/HelpSupport";
import YourTalentPage from "./pages/YourTalentPage";
import ResourceLibrary from "./pages/ResourceLibrary";
import CareerTools from "./pages/CareerTools";
import RecruiterPortal from "./pages/RecruiterPortal";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <SecurityProvider>
          <AuthProvider>
            <SecurityWrapper>
              <BrowserRouter>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/onboarding" element={<Onboarding />} />
                  <Route path="/goal-selection" element={<GoalSelection />} />
                  <Route path="/blog" element={<AppLayout><Blog /></AppLayout>} />
                  <Route path="/resources" element={<AppLayout><Resources /></AppLayout>} />
                  <Route path="/admin" element={<AppLayout><AdminDashboard /></AppLayout>} />
                  <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
                  <Route path="/skill-assessment" element={<AppLayout><SkillAssessment /></AppLayout>} />
                  <Route path="/learning-path" element={<AppLayout><LearningPath /></AppLayout>} />
                  <Route path="/learning-resources" element={<AppLayout><LearningResources /></AppLayout>} />
                  <Route path="/resume-builder" element={<AppLayout><ResumeBuilder /></AppLayout>} />
                  <Route path="/interview-practice" element={<AppLayout><InterviewPractice /></AppLayout>} />
                  <Route path="/jobs-browser" element={<AppLayout><JobsBrowser /></AppLayout>} />
                  <Route path="/community" element={<AppLayout><Community /></AppLayout>} />
                  <Route path="/internships" element={<AppLayout><Internships /></AppLayout>} />
                  <Route path="/career-notebook" element={<AppLayout><CareerNotebook /></AppLayout>} />
                  <Route path="/settings" element={<AppLayout><Settings /></AppLayout>} />
                  <Route path="/help-support" element={<AppLayout><HelpSupport /></AppLayout>} />
                  <Route path="/your-talent" element={<AppLayout><YourTalentPage /></AppLayout>} />
                  <Route path="/resource-library" element={<AppLayout><ResourceLibrary /></AppLayout>} />
                  <Route path="/career-tools" element={<AppLayout><CareerTools /></AppLayout>} />
                  <Route path="/recruiter-portal" element={<AppLayout><RecruiterPortal /></AppLayout>} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </BrowserRouter>
            </SecurityWrapper>
          </AuthProvider>
        </SecurityProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
