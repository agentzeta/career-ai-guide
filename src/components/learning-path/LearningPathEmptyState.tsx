
import React from 'react';
import { Button } from '@/components/ui/button';
import { BookOpen } from 'lucide-react';

interface LearningPathEmptyStateProps {
  onTakeAssessment: () => void;
}

const LearningPathEmptyState: React.FC<LearningPathEmptyStateProps> = ({ onTakeAssessment }) => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <div className="mb-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-8 h-8 text-gray-400" />
          </div>
          <h1 className="text-3xl font-light text-gray-900 mb-4">Create Your Learning Path</h1>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            Complete your skill assessment first to generate a personalized learning journey tailored to your goals and current expertise.
          </p>
        </div>
        <div className="space-y-4">
          <Button 
            size="lg"
            className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-base font-medium"
            onClick={onTakeAssessment}
          >
            Take Skill Assessment
          </Button>
          <p className="text-sm text-gray-500">
            Takes 10-15 minutes • Personalized recommendations
          </p>
        </div>
      </div>
    </div>
  );
};

export default LearningPathEmptyState;
