
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface JobsResultsSummaryProps {
  jobCount: number;
  searchQuery: string;
  selectedLocation: string;
  selectedJobType: string;
  onSortChange: (sortBy: string) => void;
  currentSort: string;
}

const JobsResultsSummary: React.FC<JobsResultsSummaryProps> = ({
  jobCount,
  searchQuery,
  selectedLocation,
  selectedJobType,
  onSortChange,
  currentSort
}) => {
  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'date', label: 'Date Posted' },
    { value: 'salary', label: 'Salary' },
    { value: 'company', label: 'Company' }
  ];

  const activeFilters = [
    searchQuery && { type: 'search', value: searchQuery, label: `Searching: "${searchQuery}"` },
    selectedLocation && { type: 'location', value: selectedLocation, label: `Location: ${selectedLocation}` },
    selectedJobType && { type: 'jobType', value: selectedJobType, label: `Type: ${selectedJobType}` }
  ].filter(Boolean);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-gray-900">{jobCount}</span>
            <span className="text-gray-600">jobs found</span>
          </div>
          
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {activeFilters.map((filter, index) => (
                <Badge 
                  key={index} 
                  variant="outline" 
                  className="bg-blue-50 text-blue-700 border-blue-200 text-sm"
                >
                  {filter.label}
                </Badge>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">Sort by:</span>
            <select 
              value={currentSort}
              onChange={(e) => onSortChange(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-1.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobsResultsSummary;
