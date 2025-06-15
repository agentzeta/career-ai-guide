import React, { useState, useMemo } from 'react';
import JobsHeader from '@/components/jobs/JobsHeader';
import JobsSearchFilters from '@/components/jobs/JobsSearchFilters';
import JobsResultsSummary from '@/components/jobs/JobsResultsSummary';
import JobsList from '@/components/jobs/JobsList';
import PersonalizedJobMatcher from '@/components/jobs/PersonalizedJobMatcher';
import ReferralSystem from '@/components/jobs/ReferralSystem';
import PageTagline from '@/components/common/PageTagline';
import { mockJobs } from '@/data/mockJobs';
import { Job } from '@/types/job';

const JobsBrowser = () => {
  const [showPersonalizedMatches, setShowPersonalizedMatches] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedJobType, setSelectedJobType] = useState('');
  const [currentSort, setCurrentSort] = useState('relevance');

  const handleTogglePersonalizedMatches = () => {
    setShowPersonalizedMatches(!showPersonalizedMatches);
  };

  const handleJobApply = (jobId: string) => {
    console.log('Applying to job:', jobId);
    // TODO: Implement application tracking
  };

  const handleJobSave = (jobId: string) => {
    console.log('Saving job:', jobId);
    // TODO: Implement job saving functionality
  };

  // Filter and sort jobs based on current criteria
  const filteredAndSortedJobs = useMemo(() => {
    let filtered = mockJobs.filter(job => {
      const matchesSearch = !searchQuery || 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.skills?.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesLocation = !selectedLocation || 
        job.location.toLowerCase().includes(selectedLocation.toLowerCase()) ||
        (selectedLocation === 'remote' && job.remote);

      const matchesType = !selectedJobType || 
        job.type.toLowerCase().includes(selectedJobType.toLowerCase());

      return matchesSearch && matchesLocation && matchesType;
    });

    // Sort jobs based on current sort criteria
    switch (currentSort) {
      case 'date':
        filtered.sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());
        break;
      case 'salary':
        filtered.sort((a, b) => {
          const aSalary = parseInt(a.salary.replace(/[^0-9]/g, ''));
          const bSalary = parseInt(b.salary.replace(/[^0-9]/g, ''));
          return bSalary - aSalary;
        });
        break;
      case 'company':
        filtered.sort((a, b) => a.company.localeCompare(b.company));
        break;
      default: // relevance
        // Keep original order for relevance
        break;
    }

    return filtered;
  }, [searchQuery, selectedLocation, selectedJobType, currentSort]);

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

      {showPersonalizedMatches && (
        <PersonalizedJobMatcher 
          onJobApply={handleJobApply}
        />
      )}
      
      <JobsResultsSummary
        jobCount={filteredAndSortedJobs.length}
        searchQuery={searchQuery}
        selectedLocation={selectedLocation}
        selectedJobType={selectedJobType}
        onSortChange={setCurrentSort}
        currentSort={currentSort}
      />
      
      <JobsList 
        jobs={filteredAndSortedJobs}
        onJobApply={handleJobApply}
        onJobSave={handleJobSave}
      />
      
      <ReferralSystem />
    </div>
  );
};

export default JobsBrowser;
