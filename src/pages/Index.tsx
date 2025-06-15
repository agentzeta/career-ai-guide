
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import AppLayout from '@/components/AppLayout';
import Header from '@/components/landing/Header';
import HeroSection from '@/components/landing/HeroSection';
import FeaturesGrid from '@/components/landing/FeaturesGrid';
import CTASection from '@/components/landing/CTASection';
import BackgroundPattern from '@/components/landing/BackgroundPattern';
import PageTagline from '@/components/common/PageTagline';
import { WelcomeHeader } from '@/components/dashboard/WelcomeHeader';
import { QuickActionsGrid } from '@/components/dashboard/QuickActionsGrid';
import { UserStatsSection } from '@/components/dashboard/UserStatsSection';
import { RecentActivitySection } from '@/components/dashboard/RecentActivitySection';
import { MarketingStatsSection } from '@/components/dashboard/MarketingStatsSection';
import { CallToActionSection } from '@/components/dashboard/CallToActionSection';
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
    return (
      <AppLayout>
        <div className="space-y-8">
          <WelcomeHeader />
          <PageTagline />
          <QuickActionsGrid />
          <UserStatsSection />
          <RecentActivitySection />
          <MarketingStatsSection />
          <CallToActionSection />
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
