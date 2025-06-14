
import React from 'react';
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesGrid from "@/components/landing/FeaturesGrid";
import CTASection from "@/components/landing/CTASection";
import BackgroundPattern from "@/components/landing/BackgroundPattern";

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
