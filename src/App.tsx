
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { EnhancedAuthProvider } from './contexts/EnhancedAuthContext';
import { SecurityProvider } from './contexts/SecurityContext';
import SecurityMonitor from './components/SecurityMonitor';
import AppLayout from './components/AppLayout';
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
    <EnhancedAuthProvider>
      <SecurityProvider>
        <SecurityMonitor>
          <Router>
            <Routes>
              <Route path="/auth" element={<Auth />} />
              <Route path="/" element={<AppLayout><Index /></AppLayout>} />
              <Route path="/dashboard" element={<AppLayout><Index /></AppLayout>} />
              <Route path="/skill-assessment" element={<AppLayout><SkillAssessment /></AppLayout>} />
              <Route path="/learning-path" element={<AppLayout><LearningPath /></AppLayout>} />
              <Route path="/resume-builder" element={<AppLayout><ResumeBuilder /></AppLayout>} />
              <Route path="/cover-letter-builder" element={<AppLayout><CoverLetterBuilder /></AppLayout>} />
              <Route path="/interview-practice" element={<AppLayout><InterviewPractice /></AppLayout>} />
              <Route path="/career-tools" element={<AppLayout><CareerTools /></AppLayout>} />
              <Route path="/your-talent" element={<AppLayout><YourTalentPage /></AppLayout>} />
              <Route path="/learning-resources" element={<AppLayout><LearningResources /></AppLayout>} />
              <Route path="/internships" element={<AppLayout><Internships /></AppLayout>} />
              <Route path="/jobs-browser" element={<AppLayout><JobsBrowser /></AppLayout>} />
              <Route path="/career-notebook" element={<AppLayout><CareerNotebook /></AppLayout>} />
              <Route path="/community" element={<AppLayout><Community /></AppLayout>} />
              <Route path="/settings" element={<AppLayout><Settings /></AppLayout>} />
              <Route path="/blog" element={<AppLayout><Blog /></AppLayout>} />
              <Route path="/resource-library" element={<AppLayout><ResourceLibrary /></AppLayout>} />
              <Route path="/admin" element={<AppLayout><AdminDashboard /></AppLayout>} />
              <Route path="/help-support" element={<AppLayout><HelpSupport /></AppLayout>} />
              <Route path="/terms-conditions" element={<AppLayout><TermsConditions /></AppLayout>} />
            </Routes>
          </Router>
        </SecurityMonitor>
      </SecurityProvider>
    </EnhancedAuthProvider>
  );
}

export default App;
