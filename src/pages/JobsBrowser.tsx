
import React, { useState } from 'react';
import JobsSearchFilters from '@/components/jobs/JobsSearchFilters';
import JobsList from '@/components/jobs/JobsList';
import ApplicationTracker from '@/components/jobs/ApplicationTracker';
import PersonalizedJobMatcher from '@/components/jobs/PersonalizedJobMatcher';
import JobAlerts from '@/components/jobs/JobAlerts';
import PageTagline from '@/components/common/PageTagline';
import JobsBrowserHeader from '@/components/jobs/JobsBrowserHeader';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';
import { mockJobs } from '@/data/mockJobs';
import { useNavigate } from 'react-router-dom';

const JobsBrowser = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedJobType, setSelectedJobType] = useState('');

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Browse Jobs & Apply', current: true }
  ];

  const handleJobApply = (jobId: string) => {
    console.log('Applying to job:', jobId);
  };

  const handleJobSave = (jobId: string) => {
    console.log('Saving job:', jobId);
  };

  return (
    <div className="space-y-6">
      <PageTagline />
      <JobsBrowserHeader />
      
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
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

      {/* Call to Action */}
      <CallToAction
        title="Ready to Find Your Dream Job?"
        description="Discover thousands of job opportunities matched to your skills and preferences. Apply with confidence using our AI-powered tools."
        primaryAction={{
          label: "Set Up Job Alerts",
          onClick: () => console.log('Setting up job alerts')
        }}
        secondaryAction={{
          label: "Create Resume",
          onClick: () => navigate('/resume-builder')
        }}
      />
    </div>
  );
};

export default JobsBrowser;
