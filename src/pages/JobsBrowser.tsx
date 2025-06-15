
import React from 'react';
import JobsHeader from '@/components/jobs/JobsHeader';
import JobsSearchFilters from '@/components/jobs/JobsSearchFilters';
import JobsList from '@/components/jobs/JobsList';
import PersonalizedJobMatcher from '@/components/jobs/PersonalizedJobMatcher';
import ReferralSystem from '@/components/jobs/ReferralSystem';
import PageTagline from '@/components/common/PageTagline';

const JobsBrowser = () => {
  return (
    <div className="space-y-6">
      <PageTagline />
      <JobsHeader />
      <JobsSearchFilters />
      <PersonalizedJobMatcher />
      <JobsList />
      <ReferralSystem />
    </div>
  );
};

export default JobsBrowser;
