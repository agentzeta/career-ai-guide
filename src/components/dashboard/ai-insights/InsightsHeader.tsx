
import React from 'react';
import { Sparkles } from 'lucide-react';

interface InsightsHeaderProps {
  isLoading: boolean;
}

const InsightsHeader: React.FC<InsightsHeaderProps> = ({ isLoading }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <Sparkles className="w-6 h-6 text-purple-600" />
        <h3 className="text-xl font-medium text-gray-900">AI Career Insights</h3>
      </div>
      {isLoading && (
        <div className="flex items-center gap-2 text-sm text-purple-600">
          <div className="animate-spin w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full"></div>
          Analyzing...
        </div>
      )}
    </div>
  );
};

export default InsightsHeader;
