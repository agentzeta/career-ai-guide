
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Target, TrendingUp, MapPin, Clock, ExternalLink, Info, Sparkles, RefreshCw } from 'lucide-react';
import { usePersonalizedJobMatcher } from '@/hooks/usePersonalizedJobMatcher';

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
  userSkills = ['React', 'TypeScript', 'JavaScript', 'Python'],
  userExperience = 'mid',
  onJobApply
}) => {
  const [showDetails, setShowDetails] = useState<string | null>(null);
  
  // Create user profile for AI matching
  const userProfile = {
    skills: userSkills,
    experience: userExperience,
    preferences: {
      location: 'Remote',
      remoteWork: true,
      salaryRange: '$80k - $120k',
      jobType: 'full-time',
      industry: 'Technology'
    },
    goals: 'Career advancement in software development'
  };

  const { jobMatches, isLoading, error, generatePersonalizedMatches } = usePersonalizedJobMatcher(userProfile);

  useEffect(() => {
    // Generate initial matches
    generatePersonalizedMatches(userProfile);
  }, []);

  const getMatchColor = (score: number) => {
    if (score >= 85) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score >= 70) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-rose-600 bg-rose-50 border-rose-200';
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'remote': return 'bg-cyan-100 text-cyan-700 border-cyan-200';
      case 'full-time': return 'bg-teal-100 text-teal-700 border-teal-200';
      case 'part-time': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'contract': return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const handleRefreshMatches = () => {
    generatePersonalizedMatches(userProfile);
  };

  return (
    <Card className="border-cyan-200 bg-gradient-to-br from-cyan-50/50 to-teal-50/30 shadow-lg">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Target className="w-6 h-6 text-cyan-600" />
              <Sparkles className="w-3 h-3 text-teal-400 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xl font-semibold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">
                AI-Powered Job Matches
              </h3>
              <p className="text-sm text-cyan-600">Personalized recommendations based on your profile</p>
            </div>
            {isLoading && (
              <div className="flex items-center gap-2 text-sm text-cyan-600">
                <RefreshCw className="animate-spin w-4 h-4" />
                Analyzing matches...
              </div>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefreshMatches}
            disabled={isLoading}
            className="text-cyan-600 border-cyan-200 hover:bg-cyan-50 hover:border-cyan-300 transition-all"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh Matches
          </Button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        {!isLoading && jobMatches.length > 0 && (
          <div className="space-y-4">
            {jobMatches.map((job) => (
              <div key={job.id} className="p-5 border-2 border-cyan-100 rounded-xl bg-white/80 hover:shadow-lg hover:border-cyan-200 transition-all duration-200">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">{job.title}</h4>
                      <Badge className={`text-xs font-semibold ${getMatchColor(job.matchScore)} shadow-sm`}>
                        <Sparkles className="w-3 h-3 mr-1" />
                        {job.matchScore}% Match
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span className="font-medium text-cyan-700">{job.company}</span>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-cyan-500" />
                        {job.location}
                      </div>
                      <Badge variant="outline" className={`${getTypeColor(job.type)} font-medium`}>
                        {job.type.replace('-', ' ')}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-cyan-500" />
                        {job.postedDate}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm font-semibold text-gray-700">Salary:</span>
                      <span className="text-sm text-teal-600 font-medium">{job.salary}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-semibold text-gray-700">AI Match Score:</span>
                    <span className="text-sm text-cyan-600 font-medium">{job.matchScore}/100</span>
                  </div>
                  <Progress 
                    value={job.matchScore} 
                    className="h-3 bg-gradient-to-r from-cyan-100 to-teal-100" 
                  />
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.keySkills?.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-xs bg-gradient-to-r from-cyan-100 to-teal-100 text-cyan-700 border-cyan-200">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowDetails(showDetails === job.id ? null : job.id)}
                    className="text-cyan-600 hover:text-teal-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 h-8 px-3 text-sm font-medium transition-all"
                  >
                    <Info className="w-4 h-4 mr-1" />
                    {showDetails === job.id ? 'Hide AI Analysis' : 'View AI Analysis'}
                  </Button>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-cyan-600 border-cyan-300 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 h-8 px-3 text-sm transition-all"
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      View Job
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => onJobApply?.(job.id)}
                      className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white h-8 px-3 text-sm font-medium shadow-md transition-all"
                    >
                      Apply Now
                    </Button>
                  </div>
                </div>

                {showDetails === job.id && (
                  <div className="mt-4 p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg border-2 border-cyan-200">
                    <h5 className="text-sm font-semibold text-cyan-800 mb-2 flex items-center">
                      <Sparkles className="w-4 h-4 mr-2" />
                      AI Analysis - Why this job matches you:
                    </h5>
                    <ul className="space-y-2">
                      {job.matchReasons.map((reason, index) => (
                        <li key={index} className="text-sm text-cyan-700 flex items-start gap-2">
                          <TrendingUp className="w-4 h-4 text-teal-600 mt-0.5 flex-shrink-0" />
                          {reason}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 pt-3 border-t border-cyan-200">
                      <span className="text-xs font-medium text-cyan-600">
                        Difficulty Level: <span className="capitalize text-teal-600">{job.difficultyLevel}</span>
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {isLoading && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-5 border-2 border-cyan-100 rounded-xl bg-white/80 animate-pulse">
                <div className="h-6 bg-gradient-to-r from-cyan-200 to-teal-200 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-gradient-to-r from-cyan-100 to-teal-100 rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-gradient-to-r from-cyan-100 to-teal-100 rounded w-1/4"></div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && jobMatches.length === 0 && (
          <div className="text-center py-8">
            <Target className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
            <p className="text-gray-600 mb-2">No personalized matches found</p>
            <p className="text-sm text-gray-500">Try updating your profile or refresh to get new recommendations</p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default PersonalizedJobMatcher;
