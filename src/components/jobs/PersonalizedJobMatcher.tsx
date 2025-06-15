
import React, { useState, useEffect, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Target, TrendingUp, MapPin, Clock, ExternalLink, Info, Sparkles, RefreshCw, Building2, DollarSign } from 'lucide-react';
import { usePersonalizedJobMatcher } from '@/hooks/usePersonalizedJobMatcher';

interface JobMatch {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
  matchScore: number;
  salary: string;
  postedAt: string;
  skills: string[];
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
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  // Create stable user profile using useCallback to prevent unnecessary re-renders
  const userProfile = useCallback(() => ({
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
  }), [userSkills, userExperience]);

  const { jobMatches, isLoading, error, generatePersonalizedMatches } = usePersonalizedJobMatcher();

  // Initial load with stable reference
  useEffect(() => {
    if (jobMatches.length === 0 && !isLoading) {
      generatePersonalizedMatches(userProfile());
    }
  }, []);

  const getMatchColor = useCallback((score: number) => {
    if (score >= 85) return 'text-emerald-700 bg-emerald-100 border-emerald-300';
    if (score >= 70) return 'text-amber-700 bg-amber-100 border-amber-300';
    return 'text-rose-700 bg-rose-100 border-rose-300';
  }, []);

  const getTypeColor = useCallback((type: string) => {
    const typeColors = {
      'remote': 'bg-cyan-100 text-cyan-700 border-cyan-200',
      'full-time': 'bg-teal-100 text-teal-700 border-teal-200',
      'part-time': 'bg-purple-100 text-purple-700 border-purple-200',
      'contract': 'bg-orange-100 text-orange-700 border-orange-200'
    };
    return typeColors[type] || 'bg-gray-100 text-gray-700 border-gray-200';
  }, []);

  const getDifficultyColor = useCallback((level: string) => {
    const levelColors = {
      'entry': 'bg-green-100 text-green-700',
      'mid': 'bg-blue-100 text-blue-700',
      'senior': 'bg-purple-100 text-purple-700'
    };
    return levelColors[level] || 'bg-gray-100 text-gray-700';
  }, []);

  const handleRefreshMatches = async () => {
    setIsRefreshing(true);
    try {
      await generatePersonalizedMatches(userProfile());
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleJobApply = useCallback((jobId: string) => {
    console.log('Applying to job:', jobId);
    onJobApply?.(jobId);
  }, [onJobApply]);

  const toggleDetails = useCallback((jobId: string) => {
    setShowDetails(prev => prev === jobId ? null : jobId);
  }, []);

  const LoadingCard = () => (
    <div className="p-6 border-2 border-gray-200 rounded-2xl bg-white shadow-lg animate-pulse">
      <div className="h-6 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded w-1/2 mb-3"></div>
      <div className="h-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded w-1/4"></div>
    </div>
  );

  const EmptyState = () => (
    <div className="text-center py-12">
      <Target className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
      <p className="text-gray-600 mb-2 text-lg font-semibold">No personalized matches found</p>
      <p className="text-sm text-gray-500 mb-4">Try updating your profile or refresh to get new recommendations</p>
      <Button 
        onClick={handleRefreshMatches} 
        variant="outline" 
        className="text-cyan-600 border-cyan-300 hover:bg-cyan-50"
      >
        <RefreshCw className="w-4 h-4 mr-2" />
        Try Again
      </Button>
    </div>
  );

  return (
    <Card className="border-2 border-cyan-200 bg-gradient-to-br from-cyan-50/80 to-teal-50/60 shadow-xl backdrop-blur-sm">
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Target className="w-7 h-7 text-white" />
              </div>
              <Sparkles className="w-4 h-4 text-teal-400 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">
                AI-Powered Job Matches
              </h3>
              <p className="text-base text-cyan-700 font-medium">Personalized recommendations based on your profile</p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={handleRefreshMatches}
            disabled={isLoading || isRefreshing}
            className="text-cyan-600 border-2 border-cyan-300 hover:bg-cyan-100 hover:border-cyan-400 transition-all shadow-md"
          >
            <RefreshCw className={`w-5 h-5 mr-2 ${(isLoading || isRefreshing) ? 'animate-spin' : ''}`} />
            Refresh Matches
          </Button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl text-red-700 text-sm font-medium">
            <p className="font-semibold">Error loading job matches:</p>
            <p>{error}</p>
          </div>
        )}

        {isLoading && (
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <LoadingCard key={i} />
            ))}
          </div>
        )}

        {!isLoading && jobMatches.length > 0 && (
          <div className="space-y-6">
            {jobMatches.map((job) => (
              <div key={job.id} className="p-6 border-2 border-gray-200 rounded-2xl bg-white shadow-lg hover:shadow-xl hover:border-cyan-300 transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3">
                      <h4 className="text-xl font-bold text-gray-900 truncate">{job.title}</h4>
                      <Badge className={`text-sm font-bold ${getMatchColor(job.matchScore)} shadow-sm`}>
                        <Sparkles className="w-3 h-3 mr-1" />
                        {job.matchScore}% Match
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-cyan-600" />
                        <span className="font-semibold text-cyan-700">{job.company}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600">{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-green-600" />
                        <span className="text-green-700 font-semibold">{job.salary}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600">{job.postedAt}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                      <Badge variant="outline" className={`${getTypeColor(job.type)} font-semibold border-2`}>
                        {job.type.replace('-', ' ')}
                      </Badge>
                      <Badge className={`${getDifficultyColor(job.difficultyLevel)} font-semibold`}>
                        {job.difficultyLevel} level
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="mb-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-gray-700">AI Match Score</span>
                    <span className="text-sm text-cyan-600 font-bold">{job.matchScore}/100</span>
                  </div>
                  <Progress 
                    value={job.matchScore} 
                    className="h-3 bg-gradient-to-r from-gray-200 to-gray-300" 
                  />
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  {job.skills?.slice(0, 6).map((skill, skillIndex) => (
                    <Badge key={`${skill}-${skillIndex}`} variant="secondary" className="text-xs bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 border border-blue-200 font-medium">
                      {skill}
                    </Badge>
                  ))}
                  {job.skills && job.skills.length > 6 && (
                    <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-600">
                      +{job.skills.length - 6} more
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleDetails(job.id)}
                    className="text-cyan-600 hover:text-teal-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 font-semibold transition-all"
                  >
                    <Info className="w-4 h-4 mr-2" />
                    {showDetails === job.id ? 'Hide AI Analysis' : 'View AI Analysis'}
                  </Button>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-cyan-600 border-2 border-cyan-300 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 font-semibold transition-all"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Job
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleJobApply(job.id)}
                      className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white font-bold shadow-lg transition-all"
                    >
                      Apply Now
                    </Button>
                  </div>
                </div>

                {showDetails === job.id && (
                  <div className="mt-5 p-5 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl border-2 border-cyan-200">
                    <h5 className="text-base font-bold text-cyan-800 mb-3 flex items-center">
                      <Sparkles className="w-5 h-5 mr-2" />
                      AI Analysis - Why this job matches you:
                    </h5>
                    <ul className="space-y-3">
                      {job.matchReasons.map((reason, reasonIndex) => (
                        <li key={reasonIndex} className="text-sm text-cyan-700 flex items-start gap-3">
                          <TrendingUp className="w-4 h-4 text-teal-600 mt-1 flex-shrink-0" />
                          <span className="font-medium">{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {!isLoading && jobMatches.length === 0 && <EmptyState />}
      </div>
    </Card>
  );
};

export default PersonalizedJobMatcher;
