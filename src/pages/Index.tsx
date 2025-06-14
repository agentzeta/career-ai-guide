
import React from 'react';
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import AppLayout from "@/components/AppLayout";
import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesGrid from "@/components/landing/FeaturesGrid";
import CTASection from "@/components/landing/CTASection";
import BackgroundPattern from "@/components/landing/BackgroundPattern";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Target, Video } from "lucide-react";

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

  // If user is logged in, show a simplified welcome page with app layout
  if (user) {
    return (
      <AppLayout>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-light text-gray-900 mb-4">Welcome to CareerAI Pro</h1>
            <p className="text-lg text-gray-600 font-light">
              Your AI-powered career development platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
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

          <Card className="p-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
            <div className="text-center">
              <h3 className="text-xl font-medium mb-4">Ready to advance your career?</h3>
              <p className="text-blue-100 mb-6">
                Take the first step towards your dream job with AI-powered career guidance.
              </p>
              <Button 
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50"
                onClick={() => navigate('/dashboard')}
              >
                Go to Dashboard
              </Button>
            </div>
          </Card>
        </div>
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
    </div>
  );
};

export default Index;
