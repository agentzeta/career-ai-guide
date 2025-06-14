
import React from 'react';
import { Button } from '@/components/ui/button';
import { Target } from 'lucide-react';

interface JobsHeaderProps {
  showPersonalizedMatches: boolean;
  onTogglePersonalizedMatches: () => void;
}

const JobsHeader: React.FC<JobsHeaderProps> = ({
  showPersonalizedMatches,
  onTogglePersonalizedMatches
}) => {
  return (
    <>
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-light text-gray-900 mb-4">Find Your Perfect Job</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Discover opportunities that match your skills and aspirations with our AI-powered job matching
        </p>
      </div>

      {/* Toggle for Personalized Matches */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <Target className="w-5 h-5 text-blue-600" />
          <h2 className="text-2xl font-light text-gray-900">All Job Listings</h2>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onTogglePersonalizedMatches}
          className="text-blue-600 border-blue-200 hover:bg-blue-50"
        >
          {showPersonalizedMatches ? 'Hide' : 'Show'} AI Matches
        </Button>
      </div>
    </>
  );
};

export default JobsHeader;
