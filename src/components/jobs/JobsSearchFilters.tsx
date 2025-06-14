
import React from 'react';
import { Card } from '@/components/ui/card';
import { Search, MapPin, Briefcase } from 'lucide-react';

interface JobsSearchFiltersProps {
  searchQuery: string;
  selectedLocation: string;
  selectedJobType: string;
  onSearchChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onJobTypeChange: (value: string) => void;
}

const JobsSearchFilters: React.FC<JobsSearchFiltersProps> = ({
  searchQuery,
  selectedLocation,
  selectedJobType,
  onSearchChange,
  onLocationChange,
  onJobTypeChange
}) => {
  return (
    <Card className="p-6 mb-8 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search jobs, companies, or skills..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        <div>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={selectedLocation}
              onChange={(e) => onLocationChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
            >
              <option value="">All Locations</option>
              <option value="remote">Remote</option>
              <option value="san-francisco">San Francisco</option>
              <option value="new-york">New York</option>
              <option value="seattle">Seattle</option>
            </select>
          </div>
        </div>
        <div>
          <div className="relative">
            <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={selectedJobType}
              onChange={(e) => onJobTypeChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
            >
              <option value="">All Types</option>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="contract">Contract</option>
              <option value="remote">Remote</option>
            </select>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default JobsSearchFilters;
