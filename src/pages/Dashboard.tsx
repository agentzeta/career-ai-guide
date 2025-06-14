
import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Target, 
  BookOpen, 
  Video,
  Award,
  ArrowRight,
  Play,
  Briefcase,
  FileText,
  Users,
  TrendingUp
} from 'lucide-react';
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Welcome Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light text-gray-900 mb-4">
              Welcome to your career journey
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Let's help you achieve your professional goals with personalized AI-powered guidance
            </p>
          </div>

          {/* Getting Started Steps */}
          <div className="mb-16">
            <h2 className="text-2xl font-light text-gray-900 mb-8 text-center">Get started in 3 simple steps</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-medium mx-auto mb-4">
                  1
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Define Your Goals</h3>
                <p className="text-gray-600">Tell us about your career aspirations and current situation</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-medium mx-auto mb-4">
                  2
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Assess Your Skills</h3>
                <p className="text-gray-600">Take our comprehensive skill assessment to identify gaps</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-medium mx-auto mb-4">
                  3
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Start Learning</h3>
                <p className="text-gray-600">Follow your personalized learning path to success</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card className="p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <Target className="text-black mr-3" size={24} />
                <h3 className="text-xl font-medium text-gray-900">Create Your Learning Path</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Build a personalized roadmap based on your goals and current skills
              </p>
              <Link to="/learning-path">
                <Button className="bg-black text-white hover:bg-gray-800 flex items-center">
                  Get Started
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </Link>
            </Card>

            <Card className="p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <Award className="text-black mr-3" size={24} />
                <h3 className="text-xl font-medium text-gray-900">Assess Your Skills</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Take a comprehensive assessment to understand your current capabilities
              </p>
              <Link to="/skills">
                <Button variant="outline" className="border-black text-black hover:bg-gray-50 flex items-center">
                  Start Assessment
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </Link>
            </Card>
          </div>

          {/* Additional Features */}
          <div className="grid md:grid-cols-4 gap-4">
            <Link to="/interview">
              <Card className="p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer h-full">
                <Video className="text-black mb-3" size={24} />
                <h4 className="font-medium text-gray-900 mb-2">Interview Practice</h4>
                <p className="text-sm text-gray-600">Practice with AI-powered mock interviews</p>
              </Card>
            </Link>

            <Link to="/learning-resources">
              <Card className="p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer h-full">
                <BookOpen className="text-black mb-3" size={24} />
                <h4 className="font-medium text-gray-900 mb-2">Learning Resources</h4>
                <p className="text-sm text-gray-600">Curated content for your growth</p>
              </Card>
            </Link>

            <Link to="/jobs">
              <Card className="p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer h-full">
                <Briefcase className="text-black mb-3" size={24} />
                <h4 className="font-medium text-gray-900 mb-2">Job Opportunities</h4>
                <p className="text-sm text-gray-600">Find roles that match your skills</p>
              </Card>
            </Link>

            <Link to="/resume-builder">
              <Card className="p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer h-full">
                <FileText className="text-black mb-3" size={24} />
                <h4 className="font-medium text-gray-900 mb-2">Resume Builder</h4>
                <p className="text-sm text-gray-600">Create a professional resume</p>
              </Card>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
