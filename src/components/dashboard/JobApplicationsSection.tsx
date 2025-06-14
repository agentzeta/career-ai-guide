
import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase, AlertCircle } from 'lucide-react';
import EmptyStateCard from './EmptyStateCard';

interface JobApplication {
  id: string;
  company: string;
  position: string;
  status: 'applied' | 'screening' | 'interview' | 'offer' | 'rejected';
  appliedDate: string;
  lastUpdate: string;
  nextStep?: string;
}

interface JobApplicationsSectionProps {
  jobApplications: JobApplication[];
}

const JobApplicationsSection: React.FC<JobApplicationsSectionProps> = ({
  jobApplications
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'interview': case 'offer': return 'bg-green-100 text-green-800 border-green-200';
      case 'screening': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'applied': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <Card className="lg:col-span-2 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-medium text-gray-900">Job Applications</h3>
      </div>
      
      {jobApplications.length === 0 ? (
        <EmptyStateCard
          icon={Briefcase}
          title="No Applications Yet"
          description="Start your job search by taking a skills assessment and building your profile"
          actionText="Take Skills Assessment"
          actionHref="/skills"
          color="text-blue-500"
        />
      ) : (
        <div className="space-y-4">
          {jobApplications.map((application) => (
            <div key={application.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-medium text-gray-900">{application.position}</h4>
                  <p className="text-gray-600">{application.company}</p>
                </div>
                <Badge className={getStatusColor(application.status)}>
                  {application.status}
                </Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                <div>Applied: {new Date(application.appliedDate).toLocaleDateString()}</div>
                <div>Last Update: {new Date(application.lastUpdate).toLocaleDateString()}</div>
              </div>
              
              {application.nextStep && (
                <div className="flex items-center text-sm text-blue-600">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  {application.nextStep}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default JobApplicationsSection;
