import React from 'react';
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import AppLayout from "@/components/AppLayout";
import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesGrid from "@/components/landing/FeaturesGrid";
import CTASection from "@/components/landing/CTASection";
import BackgroundPattern from "@/components/landing/BackgroundPattern";
import PreviewButton from "@/components/ui/preview-button";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Target, Video, TrendingUp } from "lucide-react";

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/auth');
    }
  };

  // Get username from user metadata or email
  const getDisplayName = () => {
    if (!user) return '';
    
    // Try to get full name from metadata
    const fullName = user.user_metadata?.full_name;
    if (fullName) return fullName;
    
    // Try to get first and last name from metadata
    const firstName = user.user_metadata?.first_name;
    const lastName = user.user_metadata?.last_name;
    if (firstName || lastName) {
      return `${firstName || ''} ${lastName || ''}`.trim();
    }
    
    // Fall back to email username (part before @)
    return user.email?.split('@')[0] || 'User';
  };

  // If user is logged in, show a dashboard-style home page
  if (user) {
    return (
      <AppLayout>
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-light text-gray-900 mb-4">Welcome Back, {getDisplayName()}!</h1>
            <p className="text-lg text-gray-600">
              Continue your career development journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/skills')}>
              <Award className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Skills Assessment</h3>
              <p className="text-gray-600 mb-4">Evaluate your current skills and get personalized insights</p>
              <Button variant="ghost" className="p-0 h-auto text-blue-600 hover:text-blue-800">
                Get Started <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/learning-path')}>
              <Target className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Learning Path</h3>
              <p className="text-gray-600 mb-4">Create a personalized learning journey</p>
              <Button variant="ghost" className="p-0 h-auto text-green-600 hover:text-green-800">
                Start Learning <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/interview')}>
              <Video className="w-8 h-8 text-purple-600 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Interview Practice</h3>
              <p className="text-gray-600 mb-4">Practice with AI-powered interview simulations</p>
              <Button variant="ghost" className="p-0 h-auto text-purple-600 hover:text-purple-800">
                Practice Now <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Assessments Completed</span>
                  <span className="font-medium">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Learning Modules</span>
                  <span className="font-medium">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Interview Practice</span>
                  <span className="font-medium">0</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Recent Activity</h3>
              <div className="text-center py-8 text-gray-500">
                <TrendingUp className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No recent activity</p>
                <p className="text-sm">Start your career journey today!</p>
              </div>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
            <div className="text-center">
              <h3 className="text-xl font-medium mb-4">Ready to advance your career?</h3>
              <p className="text-blue-100 mb-6">
                Take the first step towards your dream job with AI-powered career guidance.
              </p>
              <Button 
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50"
                onClick={() => navigate('/skills')}
              >
                Start Skills Assessment
              </Button>
            </div>
          </Card>
        </div>
        <PreviewButton />
      </AppLayout>
    );
  }

  // If user is not logged in, show the marketing page
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection onGetStarted={handleGetStarted} />
      <FeaturesGrid />
      <CTASection onGetStarted={handleGetStarted} />
      <BackgroundPattern />
      <PreviewButton />
    </div>
  );
};

export default Index;
