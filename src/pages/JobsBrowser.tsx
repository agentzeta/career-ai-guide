
import React, { useState } from 'react';
import JobsHeader from '@/components/jobs/JobsHeader';
import JobsSearchFilters from '@/components/jobs/JobsSearchFilters';
import JobsList from '@/components/jobs/JobsList';
import PersonalizedJobMatcher from '@/components/jobs/PersonalizedJobMatcher';
import ReferralSystem from '@/components/jobs/ReferralSystem';
import PageTagline from '@/components/common/PageTagline';
import { mockJobs } from '@/data/mockJobs';

const JobsBrowser = () => {
  const [showPersonalizedMatches, setShowPersonalizedMatches] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedJobType, setSelectedJobType] = useState('');

  const handleTogglePersonalizedMatches = () => {
    setShowPersonalizedMatches(!showPersonalizedMatches);
  };

  const handleJobApply = (jobId: string) => {
    console.log('Applying to job:', jobId);
  };

  const handleJobSave = (jobId: string) => {
    console.log('Saving job:', jobId);
  };

  return (
    <div className="space-y-6">
      <PageTagline />
      <JobsHeader 
        showPersonalizedMatches={showPersonalizedMatches}
        onTogglePersonalizedMatches={handleTogglePersonalizedMatches}
      />
      <JobsSearchFilters 
        searchQuery={searchQuery}
        selectedLocation={selectedLocation}
        selectedJobType={selectedJobType}
        onSearchChange={setSearchQuery}
        onLocationChange={setSelectedLocation}
        onJobTypeChange={setSelectedJobType}
      />
      <PersonalizedJobMatcher />
      <JobsList 
        jobs={mockJobs}
        onJobApply={handleJobApply}
        onJobSave={handleJobSave}
      />
      <ReferralSystem />
    </div>
  );
};

export default JobsBrowser;
