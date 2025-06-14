
import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Building } from "lucide-react";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  industry: string;
  description: string;
  tags: string[];
  salary: string;
  postedAt: string;
  type: string;
}

interface JobCardProps {
  job: Job;
  onApply: (jobId: number) => void;
  onSave: (jobId: number) => void;
}

export default function JobCard({ job, onApply, onSave }: JobCardProps) {
  return (
    <Card className="p-6 shadow-md border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-xl font-semibold mb-1">{job.title}</h3>
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Building size={16} />
                <span>{job.company}</span>
                <Badge variant="outline" className="ml-2">
                  {job.industry}
                </Badge>
              </div>
            </div>
          </div>

          <p className="text-muted-foreground mb-3 line-clamp-2">{job.description}</p>

          <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{job.postedAt}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {job.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="text-lg font-bold text-openai-green">{job.salary}</div>
        </div>

        <div className="flex flex-col gap-2 lg:w-auto w-full">
          <Button 
            onClick={() => onApply(job.id)}
            className="bg-openai-green hover:bg-openai-green/90"
          >
            Apply Now
          </Button>
          <Button 
            variant="outline" 
            onClick={() => onSave(job.id)}
          >
            Save Job
          </Button>
        </div>
      </div>
    </Card>
  );
}
