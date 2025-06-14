
import React, { useState } from 'react';
import DashboardStats from './DashboardStats';
import JobApplicationsSection from './JobApplicationsSection';
import GettingStartedGuide from './GettingStartedGuide';
import LearningProgressSection from './LearningProgressSection';
import NextStepsSection from './NextStepsSection';

interface JobApplication {
  id: string;
  company: string;
  position: string;
  status: 'applied' | 'screening' | 'interview' | 'offer' | 'rejected';
  appliedDate: string;
  lastUpdate: string;
  nextStep?: string;
}

interface LearningProgress {
  id: string;
  title: string;
  category: string;
  progress: number;
  totalModules: number;
  completedModules: number;
  deadline?: string;
  priority: 'high' | 'medium' | 'low';
}

interface Task {
  id: string;
  title: string;
  type: 'interview' | 'application' | 'learning' | 'networking';
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
}

const UserDashboard: React.FC = () => {
  // For now, we'll show empty states - in a real app this would come from the database
  const [jobApplications] = useState<JobApplication[]>([]);
  const [learningProgress] = useState<LearningProgress[]>([]);
  const [tasks] = useState<Task[]>([]);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Overview Stats - Always visible */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-100">
        <h2 className="text-2xl font-light text-gray-900 mb-6">Your Progress Overview</h2>
        <DashboardStats 
          jobApplications={jobApplications}
          learningProgress={learningProgress}
          tasks={tasks}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Job Applications - Always visible */}
        <div className="lg:col-span-2">
          <JobApplicationsSection jobApplications={jobApplications} />
        </div>

        {/* Getting Started Guide - Always visible */}
        <GettingStartedGuide />
      </div>

      {/* Learning Progress - Always visible */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-6 border border-blue-100">
        <LearningProgressSection learningProgress={learningProgress} />
      </div>

      {/* Next Steps - Always visible */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-100">
        <NextStepsSection />
      </div>
    </div>
  );
};

export default UserDashboard;
