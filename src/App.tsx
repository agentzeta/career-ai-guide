import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Onboarding from "./pages/Onboarding";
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
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/learning-path" element={<LearningPath />} />
          <Route path="/skills" element={<SkillAssessment />} />
          <Route path="/interview" element={<InterviewPractice />} />
          <Route path="/learning-resources" element={<LearningResources />} />
          <Route path="/jobs" element={<JobsBrowser />} />
          <Route path="/resume-builder" element={<ResumeBuilder />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
