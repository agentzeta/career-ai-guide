
import React from 'react';
import AppLayout from '@/components/AppLayout';
import JobsHeader from '@/components/jobs/JobsHeader';
import JobsSearchFilters from '@/components/jobs/JobsSearchFilters';
import JobsList from '@/components/jobs/JobsList';
import ApplicationTracker from '@/components/jobs/ApplicationTracker';
import PersonalizedJobMatcher from '@/components/jobs/PersonalizedJobMatcher';
import JobAlerts from '@/components/jobs/JobAlerts';
import PageTagline from '@/components/common/PageTagline';
import JobsBrowserHeader from '@/components/jobs/JobsBrowserHeader';

const JobsBrowser = () => {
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
        <JobsSearchFilters />
        
        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <JobsList />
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
