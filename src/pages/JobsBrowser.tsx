
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import JobsSearchFilters from '@/components/jobs/JobsSearchFilters';
import JobsList from '@/components/jobs/JobsList';
import ApplicationTracker from '@/components/jobs/ApplicationTracker';
import PersonalizedJobMatcher from '@/components/jobs/PersonalizedJobMatcher';
import JobAlerts from '@/components/jobs/JobAlerts';
import PageTagline from '@/components/common/PageTagline';
import JobsBrowserHeader from '@/components/jobs/JobsBrowserHeader';
import { mockJobs } from '@/data/mockJobs';

const JobsBrowser = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedJobType, setSelectedJobType] = useState('');

  const handleJobApply = (jobId: string) => {
    console.log('Applying to job:', jobId);
  };

  const handleJobSave = (jobId: string) => {
    console.log('Saving job:', jobId);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <PageTagline />
        <JobsBrowserHeader />
        
        {/* Job Matching Tools */}
        <div className="grid md:grid-cols-2 gap-6">
          <PersonalizedJobMatcher />
          <JobAlerts />
        </div>

        {/* Search Interface */}
        <JobsSearchFilters 
          searchQuery={searchQuery}
          selectedLocation={selectedLocation}
          selectedJobType={selectedJobType}
          onSearchChange={setSearchQuery}
          onLocationChange={setSelectedLocation}
          onJobTypeChange={setSelectedJobType}
        />
        
        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <JobsList 
              jobs={mockJobs}
              onJobApply={handleJobApply}
              onJobSave={handleJobSave}
            />
          </div>
          <div>
            <ApplicationTracker />
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default JobsBrowser;
