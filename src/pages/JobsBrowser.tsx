
import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import JobsHeader from '@/components/jobs/JobsHeader';
import JobsSearchFilters from '@/components/jobs/JobsSearchFilters';
import JobsResultsSummary from '@/components/jobs/JobsResultsSummary';
import JobsList from '@/components/jobs/JobsList';
import PersonalizedJobMatcher from '@/components/jobs/PersonalizedJobMatcher';
import ReferralSystem from '@/components/jobs/ReferralSystem';
import { mockJobs } from '@/data/mockJobs';

const JobsBrowser = () => {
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Navigation />
      
      <main className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <JobsHeader
            showPersonalizedMatches={showPersonalizedMatches}
            onTogglePersonalizedMatches={() => setShowPersonalizedMatches(!showPersonalizedMatches)}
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

          <JobsSearchFilters
            searchQuery={searchQuery}
            selectedLocation={selectedLocation}
            selectedJobType={selectedJobType}
            onSearchChange={setSearchQuery}
            onLocationChange={setSelectedLocation}
            onJobTypeChange={setSelectedJobType}
          />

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
        </div>
      </main>
    </div>
  );
};

export default JobsBrowser;
