
import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useEnhancedAuth } from "@/contexts/EnhancedAuthContext";

interface CTASectionProps {
  onGetStarted: () => void;
}

const CTASection: React.FC<CTASectionProps> = ({ onGetStarted }) => {
  const { user } = useEnhancedAuth();

  return (
    <section className="px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-6">
          Ready to transform your career?
        </h2>
        <p className="text-xl text-gray-500 mb-8 font-light">
          Join thousands of professionals who are already accelerating their careers with AI
        </p>
        {!user && (
          <Button 
            size="lg" 
            onClick={onGetStarted}
            className="bg-black hover:bg-gray-800 text-white px-8 py-4 h-12 text-base"
          >
            Start Your Journey Now - It's Free
            <ArrowRight className="ml-2" size={20} />
          </Button>
        )}
      </div>
    </section>
  );
};

export default CTASection;
