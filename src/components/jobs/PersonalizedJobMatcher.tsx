
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Target, TrendingUp, MapPin, Clock, ExternalLink, Info } from 'lucide-react';

interface JobMatch {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
  matchScore: number;
  salary: string;
  postedDate: string;
  keySkills: string[];
  matchReasons: string[];
  difficultyLevel: 'entry' | 'mid' | 'senior';
}

interface PersonalizedJobMatcherProps {
  userSkills?: string[];
  userExperience?: string;
  onJobApply?: (jobId: string) => void;
}

const PersonalizedJobMatcher: React.FC<PersonalizedJobMatcherProps> = ({
  userSkills = [],
  userExperience = 'mid',
  onJobApply
}) => {
  const [jobMatches, setJobMatches] = useState<JobMatch[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDetails, setShowDetails] = useState<string | null>(null);

  // Mock AI job matching function
  const generateJobMatches = async () => {
    setIsLoading(true);
    
    // Simulate AI analysis delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const mockJobs: JobMatch[] = [
      {
        id: '1',
        title: 'Senior Frontend Developer',
        company: 'TechCorp',
        location: 'San Francisco, CA',
        type: 'full-time',
        matchScore: 94,
        salary: '$120k - $150k',
        postedDate: '2 days ago',
        keySkills: ['React', 'TypeScript', 'JavaScript'],
        matchReasons: [
          'Your React expertise is a perfect match',
          'TypeScript skills align with requirements',
          'Experience level matches senior role'
        ],
        difficultyLevel: 'senior'
      },
      {
        id: '2',
        title: 'Full Stack Developer',
        company: 'InnovateLabs',
        location: 'Remote',
        type: 'remote',
        matchScore: 87,
        salary: '$90k - $120k',
        postedDate: '1 week ago',
        keySkills: ['React', 'Node.js', 'PostgreSQL'],
        matchReasons: [
          'Frontend skills match perfectly',
          'Backend experience is valued',
          'Remote work preference alignment'
        ],
        difficultyLevel: 'mid'
      },
      {
        id: '3',
        title: 'Product Manager',
        company: 'StartupXYZ',
        location: 'New York, NY',
        type: 'full-time',
        matchScore: 76,
        salary: '$100k - $130k',
        postedDate: '3 days ago',
        keySkills: ['Product Strategy', 'Analytics', 'Leadership'],
        matchReasons: [
          'Technical background is advantageous',
          'Leadership experience shows potential',
          'Industry experience relevant'
        ],
        difficultyLevel: 'mid'
      }
    ];
    
    setJobMatches(mockJobs);
    setIsLoading(false);
  };

  useEffect(() => {
    generateJobMatches();
  }, [userSkills, userExperience]);

  const getMatchColor = (score: number) => {
    if (score >= 85) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score >= 70) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-rose-600 bg-rose-50 border-rose-200';
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'remote': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'full-time': return 'bg-green-100 text-green-700 border-green-200';
      case 'part-time': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'contract': return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <Card className="border-blue-200 bg-gradient-to-br from-blue-50/50 to-indigo-50/30">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Target className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-medium text-gray-900">Personalized Job Matches</h3>
            {isLoading && (
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                Finding matches...
              </div>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={generateJobMatches}
            className="text-blue-600 border-blue-200 hover:bg-blue-50"
          >
            Refresh Matches
          </Button>
        </div>

        {!isLoading && jobMatches.length > 0 && (
          <div className="space-y-4">
            {jobMatches.map((job) => (
              <div key={job.id} className="p-5 border border-gray-200 rounded-lg bg-white/80 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">{job.title}</h4>
                      <Badge className={`text-xs font-medium ${getMatchColor(job.matchScore)}`}>
                        {job.matchScore}% Match
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span className="font-medium">{job.company}</span>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </div>
                      <Badge variant="outline" className={`${getTypeColor(job.type)}`}>
                        {job.type.replace('-', ' ')}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {job.postedDate}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm font-medium text-gray-700">Salary:</span>
                      <span className="text-sm text-gray-600">{job.salary}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-700">Match Score:</span>
                    <span className="text-sm text-gray-600">{job.matchScore}/100</span>
                  </div>
                  <Progress value={job.matchScore} className="h-2" />
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.keySkills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-xs bg-gray-100 text-gray-700">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowDetails(showDetails === job.id ? null : job.id)}
                    className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 h-8 px-3 text-sm"
                  >
                    <Info className="w-4 h-4 mr-1" />
                    {showDetails === job.id ? 'Hide Details' : 'Why this matches?'}
                  </Button>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-gray-600 border-gray-300 hover:bg-gray-50 h-8 px-3 text-sm"
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      View Job
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => onJobApply?.(job.id)}
                      className="bg-blue-600 hover:bg-blue-700 text-white h-8 px-3 text-sm"
                    >
                      Apply Now
                    </Button>
                  </div>
                </div>

                {showDetails === job.id && (
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h5 className="text-sm font-medium text-gray-800 mb-2">Why this job matches you:</h5>
                    <ul className="space-y-1">
                      {job.matchReasons.map((reason, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                          <TrendingUp className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          {reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {isLoading && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-5 border border-gray-200 rounded-lg bg-white/80 animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
};

export default PersonalizedJobMatcher;
