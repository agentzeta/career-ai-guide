import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Index from './pages/Index';
import Auth from './pages/Auth';
import SkillAssessment from './pages/SkillAssessment';
import LearningPath from './pages/LearningPath';
import ResumeBuilder from './pages/ResumeBuilder';
import CoverLetterBuilder from './pages/CoverLetterBuilder';
import InterviewPractice from './pages/InterviewPractice';
import CareerTools from './pages/CareerTools';
import YourTalentPage from './pages/YourTalentPage';
import LearningResources from './pages/LearningResources';
import Internships from './pages/Internships';
import JobsBrowser from './pages/JobsBrowser';
import CareerNotebook from './pages/CareerNotebook';
import Community from './pages/Community';
import Settings from './pages/Settings';
import Blog from './pages/Blog';
import ResourceLibrary from './pages/ResourceLibrary';
import AdminDashboard from './pages/AdminDashboard';
import HelpSupport from './pages/HelpSupport';
import TermsConditions from './pages/TermsConditions';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/skill-assessment" element={<SkillAssessment />} />
          <Route path="/learning-path" element={<LearningPath />} />
          <Route path="/resume-builder" element={<ResumeBuilder />} />
          <Route path="/cover-letter-builder" element={<CoverLetterBuilder />} />
          <Route path="/interview-practice" element={<InterviewPractice />} />
          <Route path="/career-tools" element={<CareerTools />} />
          <Route path="/your-talent" element={<YourTalentPage />} />
          <Route path="/learning-resources" element={<LearningResources />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/jobs-browser" element={<JobsBrowser />} />
          <Route path="/career-notebook" element={<CareerNotebook />} />
          <Route path="/community" element={<Community />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/resource-library" element={<ResourceLibrary />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/help-support" element={<HelpSupport />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
