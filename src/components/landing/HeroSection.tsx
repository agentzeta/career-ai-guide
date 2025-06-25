
import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEnhancedAuth } from "@/contexts/EnhancedAuthContext";

interface HeroSectionProps {
  onGetStarted: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onGetStarted }) => {
  const { user } = useEnhancedAuth();

  return (
    <section className="relative px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <Badge className="mb-8 bg-gray-100 text-gray-800 border-0 px-4 py-2 text-sm">
          <Sparkles className="w-4 h-4 mr-2" />
          AI-Powered Career Development
        </Badge>
        
        <h1 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-tight tracking-tight">
          Accelerate your career with{" "}
          <span className="font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent whitespace-nowrap">
            AI intelligence
          </span>
        </h1>
        
        <div className="text-2xl text-gray-600 font-light mb-4">
          Ace your career one step at a time
        </div>
        
        <p className="text-xl text-gray-500 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
          Get personalized learning paths, practice interviews with AI, and discover opportunities 
          tailored to your career goals. Your AI-powered career coach is ready to guide you.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button 
            size="lg" 
            onClick={onGetStarted}
            className="bg-black hover:bg-gray-800 text-white px-8 py-4 h-12 text-base"
          >
            {user ? 'Continue Your Journey' : 'Start Your Journey'}
            <ArrowRight className="ml-2" size={20} />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 h-12 text-base"
            onClick={() => {
              document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            See How It Works
          </Button>
        </div>
        
        {!user && (
          <p className="text-gray-400 text-sm">
            Free to start • No credit card required • Join 10,000+ professionals
          </p>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
