
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import JobsHeader from '@/components/jobs/JobsHeader';
import JobsSearchFilters from '@/components/jobs/JobsSearchFilters';
import JobsResultsSummary from '@/components/jobs/JobsResultsSummary';
import JobsList from '@/components/jobs/JobsList';
import PersonalizedJobMatcher from '@/components/jobs/PersonalizedJobMatcher';
import ReferralSystem from '@/components/jobs/ReferralSystem';
import { mockJobs } from '@/data/mockJobs';

const JobsBrowser = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedJobType, setSelectedJobType] = useState('');
  const [showPersonalizedMatches, setShowPersonalizedMatches] = useState(true);

  const handleJobApply = (jobId: string) => {
    console.log('Applying to job:', jobId);
    // TODO: Implement job application logic
  };

  const handleJobSave = (jobId: string) => {
    console.log('Saving job:', jobId);
    // TODO: Implement job save logic
  };

  return (
    <div className="space-y-8">
      <JobsHeader
        showPersonalizedMatches={showPersonalizedMatches}
        onTogglePersonalizedMatches={() => setShowPersonalizedMatches(!showPersonalizedMatches)}
      />

      {/* Search Filters moved to top */}
      <JobsSearchFilters
        searchQuery={searchQuery}
        selectedLocation={selectedLocation}
        selectedJobType={selectedJobType}
        onSearchChange={setSearchQuery}
        onLocationChange={setSelectedLocation}
        onJobTypeChange={setSelectedJobType}
      />

      {/* AI-Powered Job Matching Section */}
      {showPersonalizedMatches && (
        <div className="mb-8">
          <PersonalizedJobMatcher
            userSkills={['React', 'TypeScript', 'JavaScript', 'Node.js']}
            userExperience="mid"
            onJobApply={handleJobApply}
          />
        </div>
      )}

      <JobsResultsSummary
        jobCount={mockJobs.length}
        searchQuery={searchQuery}
      />

      <JobsList
        jobs={mockJobs}
        onJobApply={handleJobApply}
        onJobSave={handleJobSave}
      />

      {/* Referral System */}
      <div className="mt-16">
        <ReferralSystem />
      </div>

      {/* Call to Action */}
      <div className="text-center pt-8 border-t border-gray-200">
        <Button
          size="lg"
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
          onClick={() => navigate('/resume-builder')}
        >
          Optimize Your Resume
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
        <p className="text-sm text-gray-500 mt-2">Create a winning resume to land your dream job</p>
      </div>
    </div>
  );
};

export default JobsBrowser;
