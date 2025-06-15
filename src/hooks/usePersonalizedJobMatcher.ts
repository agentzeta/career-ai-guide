
import { useState, useEffect } from 'react';
import { useAIOrchestrator } from './useAIOrchestrator';
import { aiJobMatcher } from '@/services/aiJobMatcher';
import { mockJobs } from '@/data/mockJobs';
import { Job } from '@/types/job';

interface JobMatch extends Job {
  matchScore: number;
  matchReasons: string[];
  difficultyLevel: 'entry' | 'mid' | 'senior';
}

interface UserProfile {
  skills: string[];
  experience: string;
  preferences: {
    location?: string;
    remoteWork?: boolean;
    salaryRange?: string;
    jobType?: string;
    industry?: string;
  };
  goals?: string;
}

export const usePersonalizedJobMatcher = (userProfile?: UserProfile) => {
  const [jobMatches, setJobMatches] = useState<JobMatch[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { analyzeSkills } = useAIOrchestrator();

  const generatePersonalizedMatches = async (profile?: UserProfile) => {
    setIsLoading(true);
    setError(null);

    try {
      // Use provided profile or default profile
      const userProfileData = profile || {
        skills: ['React', 'TypeScript', 'JavaScript', 'Python', 'Node.js'],
        experience: 'mid',
        preferences: {
          location: 'Remote',
          remoteWork: true,
          salaryRange: '$80k - $120k',
          jobType: 'full-time',
          industry: 'Technology'
        },
        goals: 'Career advancement in software development'
      };

      // Create AI prompt for job matching
      const matchingPrompt = `
        As an AI career advisor, analyze the user's profile and provide personalized job recommendations from the available positions.
        
        User Profile:
        - Technical Skills: ${userProfileData.skills.join(', ')}
        - Experience Level: ${userProfileData.experience}
        - Location Preference: ${userProfileData.preferences.location}
        - Remote Work: ${userProfileData.preferences.remoteWork ? 'Preferred' : 'Not required'}
        - Salary Expectation: ${userProfileData.preferences.salaryRange}
        - Job Type: ${userProfileData.preferences.jobType}
        - Industry Interest: ${userProfileData.preferences.industry}
        - Career Goals: ${userProfileData.goals}
        
        Available Jobs: ${JSON.stringify(mockJobs.slice(0, 10))}
        
        For each job, calculate a match score (0-100) and provide specific reasons why it matches the user's profile. Focus on:
        1. Technical skill alignment
        2. Experience level fit
        3. Location/remote work compatibility
        4. Career growth potential
        5. Industry alignment
        
        Return detailed analysis with match scores and personalized recommendations.
      `;

      // Use AI to analyze job matches
      const aiResponse = await analyzeSkills({ prompt: matchingPrompt }, 'job_matching');
      
      if (aiResponse.analysis) {
        // Parse AI response and create structured matches
        const matches = await parseAIJobMatches(aiResponse.analysis, userProfileData);
        setJobMatches(matches);
      } else {
        // Fallback to rule-based matching
        const fallbackMatches = await aiJobMatcher.getPersonalizedJobMatches(userProfileData, mockJobs);
        setJobMatches(fallbackMatches);
      }
      
    } catch (err) {
      console.error('Error generating personalized matches:', err);
      setError('Failed to generate personalized job matches');
      
      // Fallback to basic matching
      const fallbackMatches = generateBasicMatches(profile);
      setJobMatches(fallbackMatches);
    } finally {
      setIsLoading(false);
    }
  };

  const parseAIJobMatches = async (aiAnalysis: string, userProfile: UserProfile): Promise<JobMatch[]> => {
    try {
      // Enhanced parsing of AI response to extract job matches
      const matches: JobMatch[] = [];
      
      // Use regex or string processing to extract job recommendations
      // This is a simplified version - in production, you'd want more robust parsing
      const jobAnalysisRegex = /Job (\d+)[\s\S]*?Score[:\s]*(\d+)[\s\S]*?Reasons?[:\s]*(.*?)(?=Job \d+|$)/gi;
      let match;
      
      while ((match = jobAnalysisRegex.exec(aiAnalysis)) !== null) {
        const jobIndex = parseInt(match[1]) - 1;
        const score = parseInt(match[2]);
        const reasons = match[3].split(/[.\n]/).filter(r => r.trim().length > 0).slice(0, 3);
        
        if (jobIndex < mockJobs.length && score > 0) {
          const job = mockJobs[jobIndex];
          matches.push({
            ...job,
            matchScore: Math.min(100, score),
            matchReasons: reasons.map(r => r.trim()),
            difficultyLevel: determineDifficultyLevel(job, userProfile)
          });
        }
      }
      
      // If parsing fails, use fallback
      if (matches.length === 0) {
        return generateEnhancedMatches(userProfile);
      }
      
      return matches.sort((a, b) => b.matchScore - a.matchScore).slice(0, 5);
      
    } catch (error) {
      console.error('Error parsing AI job matches:', error);
      return generateEnhancedMatches(userProfile);
    }
  };

  const generateEnhancedMatches = (userProfile?: UserProfile): JobMatch[] => {
    const profile = userProfile || {
      skills: ['React', 'TypeScript', 'JavaScript'],
      experience: 'mid',
      preferences: { remoteWork: true }
    };

    return mockJobs.slice(0, 6).map((job, index) => {
      let score = 50; // Base score
      const reasons: string[] = [];

      // Skill matching with more sophisticated algorithm
      const userSkills = profile.skills.map(s => s.toLowerCase());
      const jobRequiredSkills = job.skills?.map(s => s.toLowerCase()) || [];
      
      const skillMatches = jobRequiredSkills.filter(skill => 
        userSkills.some(userSkill => 
          skill.includes(userSkill) || userSkill.includes(skill) ||
          levenshteinDistance(skill, userSkill) <= 2
        )
      );

      if (skillMatches.length > 0) {
        const skillScore = (skillMatches.length / Math.max(jobRequiredSkills.length, 1)) * 35;
        score += skillScore;
        reasons.push(`${skillMatches.length} of your key skills align perfectly with this role`);
      }

      // Remote work bonus
      if (profile.preferences.remoteWork && (job.remote || job.location.toLowerCase().includes('remote'))) {
        score += 15;
        reasons.push('Remote work option matches your preference');
      }

      // Experience level matching
      const difficultyLevel = determineDifficultyLevel(job, profile);
      if ((profile.experience === 'mid' && difficultyLevel === 'mid') ||
          (profile.experience === 'senior' && difficultyLevel === 'senior') ||
          (profile.experience === 'entry' && difficultyLevel === 'entry')) {
        score += 10;
        reasons.push('Experience level is a perfect match');
      }

      // Industry relevance
      if (profile.preferences.industry && 
          job.industry?.toLowerCase().includes(profile.preferences.industry.toLowerCase())) {
        score += 10;
        reasons.push('Industry aligns with your interests');
      }

      // Add some randomization for diversity
      score += Math.random() * 10;

      // Ensure we have at least one reason
      if (reasons.length === 0) {
        reasons.push('Strong potential based on your profile');
      }

      return {
        ...job,
        matchScore: Math.min(100, Math.max(60, Math.round(score))),
        matchReasons: reasons.slice(0, 3),
        difficultyLevel
      };
    }).sort((a, b) => b.matchScore - a.matchScore);
  };

  const generateBasicMatches = (userProfile?: UserProfile): JobMatch[] => {
    return mockJobs.slice(0, 5).map((job, index) => ({
      ...job,
      matchScore: 85 - (index * 5),
      matchReasons: [
        'Your technical skills are highly relevant',
        'Great opportunity for career growth',
        'Company culture aligns with your goals'
      ],
      difficultyLevel: 'mid' as const
    }));
  };

  const determineDifficultyLevel = (job: Job, userProfile: any): 'entry' | 'mid' | 'senior' => {
    const title = job.title.toLowerCase();
    if (title.includes('senior') || title.includes('lead') || title.includes('principal')) {
      return 'senior';
    } else if (title.includes('junior') || title.includes('entry') || title.includes('intern')) {
      return 'entry';
    }
    return 'mid';
  };

  const levenshteinDistance = (str1: string, str2: string): number => {
    const matrix = Array.from({ length: str2.length + 1 }, (_, i) => [i]);
    matrix[0] = Array.from({ length: str1.length + 1 }, (_, i) => i);

    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2[i - 1] === str1[j - 1]) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j - 1] + 1
          );
        }
      }
    }

    return matrix[str2.length][str1.length];
  };

  useEffect(() => {
    if (userProfile) {
      generatePersonalizedMatches(userProfile);
    }
  }, [userProfile]);

  return {
    jobMatches,
    isLoading,
    error,
    generatePersonalizedMatches
  };
};
