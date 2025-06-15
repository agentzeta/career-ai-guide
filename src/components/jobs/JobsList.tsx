
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import JobCard from './JobCard';
import { Job } from '@/types/job';
import { Users, Globe, MessageCircle, Calendar, Network } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AskAIHelp from '@/components/common/AskAIHelp';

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
  const { toast } = useToast();

  const jobTips = [
    {
      icon: Users,
      title: 'LinkedIn Groups'
    },
    {
      icon: Globe,
      title: 'Job Sites'
    },
    {
      icon: MessageCircle,
      title: 'Telegram Groups'
    },
    {
      icon: Calendar,
      title: 'Local Meetups'
    },
    {
      icon: Network,
      title: 'Conferences'
    },
    {
      icon: Users,
      title: 'Network'
    }
  ];

  const handleJobApplyWithNotification = (jobId: string) => {
    onJobApply(jobId);
    toast({
      title: "Application Submitted",
      description: "Your job application has been successfully submitted!"
    });
  };

  const handleJobSaveWithNotification = (jobId: string) => {
    onJobSave(jobId);
    toast({
      title: "Job Saved",
      description: "Job has been saved to your favorites!"
    });
  };

  return (
    <>
      {/* Job Listings */}
      <div className="grid grid-cols-1 gap-6">
        {jobs.map((job) => (
          <JobCard 
            key={job.id} 
            job={job} 
            onApply={handleJobApplyWithNotification}
            onSave={handleJobSaveWithNotification}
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

      {/* More Tips & Resources Section */}
      <div className="mt-16 space-y-8">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">More Tips & Resources for Jobs</h2>
          <p className="text-gray-600">Expand your job search beyond traditional applications</p>
        </div>

        {/* Tips Grid - Smaller Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {jobTips.map((tip, index) => {
            const Icon = tip.icon;
            return (
              <Card key={index} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-cyan-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm">{tip.title}</h3>
                </div>
              </Card>
            );
          })}
        </div>

        {/* AI Help Section */}
        <AskAIHelp />
      </div>
    </>
  );
};

export default JobsList;
