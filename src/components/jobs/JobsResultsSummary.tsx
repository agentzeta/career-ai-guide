
import React from 'react';
import { Badge } from '@/components/ui/badge';

interface JobsResultsSummaryProps {
  jobCount: number;
  searchQuery: string;
}

const JobsResultsSummary: React.FC<JobsResultsSummaryProps> = ({
  jobCount,
  searchQuery
}) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-4">
        <span className="text-gray-600">
          Found <span className="font-semibold text-gray-900">{jobCount}</span> jobs
        </span>
        {searchQuery && (
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            Searching: "{searchQuery}"
          </Badge>
        )}
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Sort by:</span>
        <select className="text-sm border border-gray-300 rounded px-3 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
          <option>Relevance</option>
          <option>Date Posted</option>
          <option>Salary</option>
          <option>Company</option>
        </select>
      </div>
    </div>
  );
};

export default JobsResultsSummary;
