
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function CallToActionSection() {
  const navigate = useNavigate();

  return (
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
  );
}
