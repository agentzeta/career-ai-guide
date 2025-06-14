
import React from 'react';
import { Button } from '@/components/ui/button';
import JobCard from './JobCard';
import { Job } from '@/types/job';

interface JobsListProps {
  jobs: Job[];
  onJobApply: (jobId: string) => void;
  onJobSave: (jobId: string) => void;
}

const JobsList: React.FC<JobsListProps> = ({
  jobs,
  onJobApply,
  onJobSave
}) => {
  return (
    <>
      {/* Job Listings */}
      <div className="grid grid-cols-1 gap-6">
        {jobs.map((job) => (
          <JobCard 
            key={job.id} 
            job={job} 
            onApply={onJobApply}
            onSave={onJobSave}
          />
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-12">
        <Button 
          variant="outline" 
          size="lg"
          className="bg-white hover:bg-gray-50 border-gray-300"
        >
          Load More Jobs
        </Button>
      </div>
    </>
  );
};

export default JobsList;
