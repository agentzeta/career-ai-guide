
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BookOpen, ArrowRight } from 'lucide-react';

const InterviewCallToAction: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-2xl p-8 text-center border-2 border-cyan-200 mt-8">
      <BookOpen className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
      <h3 className="text-2xl font-light text-gray-900 mb-4">Want to enhance your learning?</h3>
      <p className="text-cyan-700 mb-6 max-w-2xl mx-auto">
        Discover comprehensive learning resources to complement your interview practice and accelerate your career growth.
      </p>
      <Button 
        onClick={() => navigate('/learning-resources')}
        size="lg"
        className="px-8 py-3 font-medium bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white"
      >
        Explore More Resources
        <ArrowRight className="ml-2 w-5 h-5" />
      </Button>
    </div>
  );
};

export default InterviewCallToAction;
