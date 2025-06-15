
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import JobCard from './JobCard';
import { Job } from '@/types/job';
import { Search, Users, Globe, MessageCircle, Calendar, Network, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const { toast } = useToast();

  const jobTips = [
    {
      icon: Users,
      title: 'LinkedIn Groups',
      description: 'Join industry-specific groups and engage with posts'
    },
    {
      icon: Globe,
      title: 'Job Sites',
      description: 'Check Indeed, Glassdoor, AngelList, and niche boards'
    },
    {
      icon: MessageCircle,
      title: 'Telegram Groups',
      description: 'Find tech communities and job posting channels'
    },
    {
      icon: Calendar,
      title: 'Local Meetups',
      description: 'Attend industry meetups and networking events'
    },
    {
      icon: Network,
      title: 'Conferences',
      description: 'Participate in conferences and workshops'
    },
    {
      icon: Users,
      title: 'Network',
      description: 'Reach out to connections and ask for referrals'
    }
  ];

  const handleAiHelp = async () => {
    if (!aiQuestion.trim()) return;
    
    setIsAiLoading(true);
    try {
      // Simple AI response simulation - in a real app, this would call an AI service
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const responses = [
        "Focus on tailoring your resume for each application. Research the company culture and mention specific projects or values that align with your interests.",
        "Consider reaching out to current employees on LinkedIn for informational interviews. This can give you insider insights about the role and company.",
        "Make sure your LinkedIn profile is optimized with relevant keywords for your target roles. Recruiters often search using specific terms.",
        "Don't forget about smaller companies and startups. They often have less competition and may offer more growth opportunities.",
        "Follow up on applications after 1-2 weeks with a polite email expressing continued interest and asking about timeline."
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setAiResponse(randomResponse);
      
      toast({
        title: "AI Help",
        description: "Got some personalized job search advice for you!"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get AI help. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsAiLoading(false);
    }
  };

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

        {/* Tips Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {jobTips.map((tip, index) => {
            const Icon = tip.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{tip.title}</h3>
                    <p className="text-sm text-gray-600">{tip.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* AI Help Section */}
        <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h3 className="text-lg font-semibold text-gray-900">Ask AI for Help</h3>
            </div>
            
            <div className="flex space-x-3">
              <Input
                placeholder="Ask for job search advice, resume tips, or interview help..."
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAiHelp()}
                className="flex-1"
              />
              <Button 
                onClick={handleAiHelp}
                disabled={isAiLoading || !aiQuestion.trim()}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                {isAiLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
              </Button>
            </div>

            {aiResponse && (
              <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
                <div className="flex items-start space-x-3">
                  <Sparkles className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700 leading-relaxed">{aiResponse}</p>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </>
  );
};

export default JobsList;
