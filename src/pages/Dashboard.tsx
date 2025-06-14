
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { 
  Video, 
  Target, 
  Award, 
  FileText, 
  Briefcase, 
  BookOpen,
  TrendingUp,
  Play,
  ArrowRight
} from 'lucide-react';
import VideoInterviewDemo from '@/components/interview/VideoInterviewDemo';

const Dashboard = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      title: "Take Skills Assessment",
      description: "Discover your strengths and areas for improvement",
      icon: Award,
      color: "bg-blue-500",
      action: () => navigate('/skills'),
      badge: "Recommended"
    },
    {
      title: "Practice Interview",
      description: "AI-powered mock interviews with real-time feedback",
      icon: Video,
      color: "bg-purple-500",
      action: () => navigate('/interview'),
      badge: "Popular"
    },
    {
      title: "Build Resume",
      description: "Create professional resumes with AI assistance",
      icon: FileText,
      color: "bg-emerald-500",
      action: () => navigate('/resume-builder'),
      badge: "New"
    },
    {
      title: "Find Jobs",
      description: "Browse AI-matched job opportunities",
      icon: Briefcase,
      color: "bg-orange-500",
      action: () => navigate('/jobs'),
      badge: null
    }
  ];

  const learningStats = [
    { label: "Skills Assessed", value: "0", icon: Target },
    { label: "Interviews Completed", value: "0", icon: Video },
    { label: "Learning Hours", value: "0", icon: BookOpen },
    { label: "Career Score", value: "—", icon: TrendingUp }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-light text-gray-900 mb-2">Welcome to CareerAI Pro</h1>
        <p className="text-gray-600">Your AI-powered career development journey starts here</p>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={action.action}>
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="text-white" size={24} />
                </div>
                {action.badge && (
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 text-xs">
                    {action.badge}
                  </Badge>
                )}
              </div>
              <h3 className="font-medium text-gray-900 mb-2">{action.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{action.description}</p>
              <Button variant="outline" size="sm" className="w-full">
                Get Started <ArrowRight size={14} className="ml-2" />
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Stats Overview */}
      <Card className="p-6">
        <h2 className="text-xl font-medium text-gray-900 mb-6">Your Progress</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {learningStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Icon className="text-gray-600" size={20} />
                </div>
                <div className="text-2xl font-light text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Featured Demo Section */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-medium text-gray-900 mb-4">Try Our AI Interview</h2>
          <VideoInterviewDemo />
        </div>
        
        <Card className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Start Guide</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-blue-600">1</span>
              </div>
              <div>
                <p className="font-medium text-gray-900">Complete Skills Assessment</p>
                <p className="text-sm text-gray-600">Identify your current skill level</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-purple-600">2</span>
              </div>
              <div>
                <p className="font-medium text-gray-900">Practice Interviews</p>
                <p className="text-sm text-gray-600">Build confidence with AI mock interviews</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-emerald-600">3</span>
              </div>
              <div>
                <p className="font-medium text-gray-900">Create Your Resume</p>
                <p className="text-sm text-gray-600">Build a professional resume with AI help</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-orange-600">4</span>
              </div>
              <div>
                <p className="font-medium text-gray-900">Find Your Dream Job</p>
                <p className="text-sm text-gray-600">Apply to AI-matched opportunities</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Call to Action */}
      <div className="text-center pt-8 border-t border-gray-200">
        <Button
          size="lg"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
          onClick={() => navigate('/skills')}
        >
          Start Your Assessment
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
        <p className="text-sm text-gray-500 mt-2">Begin your personalized career journey today</p>
      </div>
    </div>
  );
};

export default Dashboard;
