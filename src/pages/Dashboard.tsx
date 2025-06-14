
import React from 'react';
import AppLayout from '@/components/AppLayout';
import UserDashboard from '@/components/dashboard/UserDashboard';
import AICareerInsights from '@/components/dashboard/AICareerInsights';
import GettingStartedGuide from '@/components/dashboard/GettingStartedGuide';
import NextStepsSection from '@/components/dashboard/NextStepsSection';
import { Button } from '@/components/ui/button';
import { ArrowRight, Video } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <AppLayout>
      <div className="space-y-8">
        <UserDashboard />
        <AICareerInsights />
        
        {/* AI Interview and Quickstart Guide - Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Try our AI interview */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-8 border border-purple-100">
            <div className="flex items-center mb-4">
              <Video className="w-8 h-8 text-purple-600 mr-3" />
              <h3 className="text-2xl font-light text-gray-900">Try our AI Interview</h3>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Practice with our AI interviewer and get instant feedback on your responses, 
              body language, and communication skills.
            </p>
            <Button 
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3"
              onClick={() => navigate('/interview')}
            >
              Start AI Interview
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Quickstart Guide */}
          <div className="flex-1">
            <GettingStartedGuide />
          </div>
        </div>

        <NextStepsSection />
        
        {/* Call to Action */}
        <div className="text-center pt-8 border-t border-gray-200">
          <Button
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
            onClick={() => navigate('/learning-path')}
          >
            Continue Learning Path
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <p className="text-sm text-gray-500 mt-2">Keep building your skills with personalized learning</p>
        </div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
