
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import AppLayout from '@/components/AppLayout';
import Header from '@/components/landing/Header';
import HeroSection from '@/components/landing/HeroSection';
import FeaturesGrid from '@/components/landing/FeaturesGrid';
import CTASection from '@/components/landing/CTASection';
import BackgroundPattern from '@/components/landing/BackgroundPattern';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users,
  TrendingUp,
  Target,
  Award,
  BookOpen,
  Video,
  ArrowRight,
  Activity,
  FileText,
  Briefcase
} from 'lucide-react';
import PreviewButton from '@/components/ui/preview-button';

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

  // If user is logged in, show dashboard with AppLayout
  if (user) {
    const stats = [
      {
        icon: Users,
        value: "50,000+",
        label: "Resumes Created"
      },
      {
        icon: TrendingUp,
        value: "85%",
        label: "Interview Rate"
      },
      {
        icon: Target,
        value: "95%",
        label: "ATS Pass Rate"
      }
    ];

    const userStats = [
      {
        label: "Assessments Completed",
        value: "0",
        color: "text-blue-500"
      },
      {
        label: "Learning Modules",
        value: "0", 
        color: "text-green-500"
      },
      {
        label: "Interview Practice",
        value: "0",
        color: "text-purple-500"
      }
    ];

    const quickActions = [
      {
        title: "Assess Your Skills",
        description: "Evaluate your current skills and get personalized insights",
        buttonText: "Get Started",
        icon: Award,
        href: "/skills",
        gradient: "from-blue-50 to-blue-100"
      },
      {
        title: "Create Learning Path", 
        description: "Create a personalized learning journey",
        buttonText: "Start Learning",
        icon: Target,
        href: "/learning-path",
        gradient: "from-emerald-50 to-emerald-100"
      },
      {
        title: "Interview Practice",
        description: "Practice with AI-powered interview simulations", 
        buttonText: "Practice Now",
        icon: Video,
        href: "/interview",
        gradient: "from-purple-50 to-purple-100"
      },
      {
        title: "Build Resume",
        description: "Create ATS-optimized resumes with AI assistance",
        buttonText: "Build Resume",
        icon: FileText,
        href: "/resume-builder",
        gradient: "from-orange-50 to-orange-100"
      },
      {
        title: "Browse Jobs & Apply",
        description: "Discover and apply to personalized job opportunities",
        buttonText: "Browse Jobs",
        icon: Briefcase,
        href: "/jobs",
        gradient: "from-indigo-50 to-indigo-100"
      }
    ];

    return (
      <AppLayout>
        {/* Welcome Message - At the top */}
        <div className="text-center mb-8 bg-gradient-to-r from-blue-25 to-purple-25 p-8 rounded-2xl border border-blue-50">
          <h1 className="text-4xl font-light text-gray-800 mb-3">
            Welcome Back, {user.user_metadata?.username || user.user_metadata?.full_name || 'User'}!
          </h1>
          <p className="text-xl text-gray-600 font-light">Continue your career development journey</p>
        </div>

        {/* Tagline */}
        <div className="text-center mb-8">
          <p className="text-lg font-light text-gray-600 italic">
            "Ace your career one step at a time"
          </p>
        </div>

        {/* Quick Actions Grid - 5 boxes in a single row with fixed heights for alignment */}
        <div className="mb-8">
          <h2 className="text-2xl font-light text-gray-800 mb-6 text-center">Quick Actions</h2>
          <div className="grid grid-cols-5 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Card key={index} className="p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 group cursor-pointer hover:border-blue-200 flex flex-col h-[280px]">
                  <div className="text-center flex flex-col flex-1">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-r ${action.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-gray-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">{action.title}</h3>
                    <div className="flex-1 flex items-center">
                      <p className="text-gray-500 text-sm leading-relaxed h-[3rem] flex items-center justify-center">{action.description}</p>
                    </div>
                    <div className="mt-auto pt-4">
                      <Button 
                        onClick={() => navigate(action.href)}
                        className="w-full transition-colors text-sm"
                      >
                        {action.buttonText}
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-gradient-to-r from-emerald-25 to-teal-25 rounded-2xl p-6 border border-emerald-50 mb-8">
          <h2 className="text-2xl font-light text-gray-800 mb-6 text-center">Quick Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {userStats.map((stat, index) => (
              <div key={index} className="text-center bg-white rounded-xl p-6 shadow-sm border border-gray-50">
                <div className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gradient-to-r from-rose-25 to-pink-25 rounded-2xl p-6 border border-rose-50 mb-8">
          <div className="flex items-center mb-6">
            <Activity className="w-6 h-6 text-rose-500 mr-3" />
            <h2 className="text-2xl font-light text-gray-800">Recent Activity</h2>
          </div>
          <div className="text-center py-8">
            <div className="text-gray-500 mb-4">No recent activity</div>
            <p className="text-sm text-gray-400">Start your career journey today!</p>
          </div>
        </div>

        {/* Marketing Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="text-center p-6 border border-gray-100 hover:shadow-md transition-shadow bg-gradient-to-br from-gray-25 to-white">
                <Icon className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 text-center text-blue-800 mb-8 border border-blue-100">
          <h3 className="text-2xl font-light mb-4">Ready to advance your career?</h3>
          <p className="text-blue-700 mb-6 max-w-2xl mx-auto">
            Take the first step towards your dream job with AI-powered career guidance.
          </p>
          <Button 
            onClick={() => navigate('/skills')}
            size="lg"
            className="px-8 py-3 font-medium"
          >
            Start Skills Assessment
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>

        <PreviewButton />
      </AppLayout>
    );
  }

  // Landing page for non-authenticated users
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <BackgroundPattern />
     
      <div className="relative z-10">
        <Header />
        <HeroSection onGetStarted={handleGetStarted} />
        <FeaturesGrid />
        <CTASection onGetStarted={handleGetStarted} />
      </div>
      
      <PreviewButton />
    </div>
  );
};

export default Index;
