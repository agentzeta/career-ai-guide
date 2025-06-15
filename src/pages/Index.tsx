
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import AppLayout from '@/components/AppLayout';
import Header from '@/components/landing/Header';
import HeroSection from '@/components/landing/HeroSection';
import FeaturesGrid from '@/components/landing/FeaturesGrid';
import CTASection from '@/components/landing/CTASection';
import BackgroundPattern from '@/components/landing/BackgroundPattern';
import UserDashboard from '@/components/dashboard/UserDashboard';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Users,
  TrendingUp,
  Target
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

    return (
      <AppLayout>
        {/* Welcome Message */}
        <div className="text-center mb-8 bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
          <h1 className="text-3xl font-light text-gray-900 mb-2">
            Welcome back, {user.user_metadata?.username || user.user_metadata?.full_name || 'User'}!
          </h1>
          <p className="text-lg text-gray-600">Ready to advance your career? Let's continue your journey.</p>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-light text-gray-900 mb-2">Your Career Development Overview</h2>
          <p className="text-gray-600">Track your progress and explore new opportunities</p>
        </div>

        {/* Marketing Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="text-center p-6 border border-gray-200 hover:shadow-md transition-shadow">
                <Icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </Card>
            );
          })}
        </div>

        <UserDashboard />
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
