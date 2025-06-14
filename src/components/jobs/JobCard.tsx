
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, DollarSign, Building, Bookmark } from 'lucide-react';
import { Job } from '@/types/job';

interface JobCardProps {
  job: Job;
  onApply: (jobId: string) => void;
  onSave: (jobId: string) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, onApply, onSave }) => {
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="text-xl font-medium text-gray-900">{job.title}</h3>
            {job.isRemote && (
              <Badge className="bg-blue-100 text-blue-700 border-blue-200">Remote</Badge>
            )}
            {job.isUrgent && (
              <Badge className="bg-red-100 text-red-700 border-red-200">Urgent</Badge>
            )}
          </div>
          <div className="flex items-center space-x-4 text-gray-600 mb-3">
            <div className="flex items-center">
              <Building size={16} className="mr-1" />
              <span>{job.company}</span>
            </div>
            <div className="flex items-center">
              <MapPin size={16} className="mr-1" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center">
              <Clock size={16} className="mr-1" />
              <span>{job.type}</span>
            </div>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onSave(job.id)}
          className="ml-4"
        >
          <Bookmark size={16} />
        </Button>
      </div>

      <p className="text-gray-700 mb-4 line-clamp-3">{job.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {job.requiredSkills.slice(0, 4).map((skill, index) => (
          <Badge key={index} variant="secondary" className="text-xs">
            {skill}
          </Badge>
        ))}
        {job.requiredSkills.length > 4 && (
          <Badge variant="secondary" className="text-xs">
            +{job.requiredSkills.length - 4} more
          </Badge>
        )}
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center text-gray-900 font-medium">
          <DollarSign size={16} className="mr-1" />
          <span>{job.salary}</span>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            View Details
          </Button>
          <Button 
            onClick={() => onApply(job.id)}
            className="bg-purple-100 hover:bg-purple-200 text-purple-700 border-purple-200"
            size="sm"
          >
            Apply Now
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default JobCard;
