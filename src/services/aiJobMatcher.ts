
import { useAIOrchestrator } from '@/hooks/useAIOrchestrator';
import { Job } from '@/types/job';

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

interface JobMatch extends Job {
  matchScore: number;
  matchReasons: string[];
  difficultyLevel: 'entry' | 'mid' | 'senior';
}

export class AIJobMatcherService {
  private aiOrchestrator: any;

  constructor() {
    // Initialize AI orchestrator for job matching
  }

  async getPersonalizedJobMatches(
    userProfile: UserProfile, 
    availableJobs: Job[]
  ): Promise<JobMatch[]> {
    try {
      // Create a comprehensive prompt for AI analysis
      const analysisPrompt = `
        Analyze the user profile and available jobs to provide personalized job matches.
        
        User Profile:
        - Skills: ${userProfile.skills.join(', ')}
        - Experience Level: ${userProfile.experience}
        - Location Preference: ${userProfile.preferences.location || 'Any'}
        - Remote Work: ${userProfile.preferences.remoteWork ? 'Yes' : 'No'}
        - Salary Range: ${userProfile.preferences.salaryRange || 'Not specified'}
        - Preferred Job Type: ${userProfile.preferences.jobType || 'Any'}
        - Industry Interest: ${userProfile.preferences.industry || 'Any'}
        - Career Goals: ${userProfile.goals || 'Not specified'}
        
        Available Jobs:
        ${availableJobs.map(job => `
          ID: ${job.id}
          Title: ${job.title}
          Company: ${job.company}
          Location: ${job.location}
          Type: ${job.type}
          Skills Required: ${job.skills?.join(', ') || 'Not specified'}
          Salary: ${job.salary}
          Description: ${job.description.substring(0, 200)}...
        `).join('\n')}
        
        For each job, provide:
        1. Match score (0-100) based on skill alignment, experience fit, and preference matching
        2. 2-3 specific reasons why this job matches the user
        3. Difficulty level assessment (entry/mid/senior)
        4. Rank jobs by overall fit
        
        Return only the top 5 best matches in JSON format:
        {
          "matches": [
            {
              "jobId": "string",
              "matchScore": number,
              "matchReasons": ["reason1", "reason2", "reason3"],
              "difficultyLevel": "entry|mid|senior"
            }
          ]
        }
      `;

      // Use AI orchestrator to analyze job matches
      const response = await fetch('/api/ai-job-matcher', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: analysisPrompt,
          userProfile,
          jobs: availableJobs
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get AI job matches');
      }

      const aiResponse = await response.json();
      
      // Parse AI response and merge with job data
      const matches = this.parseAIResponse(aiResponse, availableJobs);
      
      return matches.sort((a, b) => b.matchScore - a.matchScore);
      
    } catch (error) {
      console.error('Error getting AI job matches:', error);
      // Fallback to rule-based matching
      return this.getFallbackMatches(userProfile, availableJobs);
    }
  }

  private parseAIResponse(aiResponse: any, availableJobs: Job[]): JobMatch[] {
    try {
      const parsed = typeof aiResponse === 'string' ? JSON.parse(aiResponse) : aiResponse;
      const matches: JobMatch[] = [];

      if (parsed.matches && Array.isArray(parsed.matches)) {
        for (const match of parsed.matches) {
          const job = availableJobs.find(j => j.id === match.jobId);
          if (job) {
            matches.push({
              ...job,
              matchScore: Math.min(100, Math.max(0, match.matchScore)),
              matchReasons: match.matchReasons || [],
              difficultyLevel: match.difficultyLevel || 'mid'
            });
          }
        }
      }

      return matches;
    } catch (error) {
      console.error('Error parsing AI response:', error);
      return [];
    }
  }

  private getFallbackMatches(userProfile: UserProfile, availableJobs: Job[]): JobMatch[] {
    // Rule-based fallback matching algorithm
    return availableJobs.map(job => {
      let score = 0;
      const reasons: string[] = [];

      // Skill matching
      const userSkills = userProfile.skills.map(s => s.toLowerCase());
      const jobSkills = job.skills?.map(s => s.toLowerCase()) || [];
      const skillMatch = jobSkills.filter(skill => 
        userSkills.some(userSkill => userSkill.includes(skill) || skill.includes(userSkill))
      );

      if (skillMatch.length > 0) {
        score += (skillMatch.length / Math.max(jobSkills.length, 1)) * 40;
        reasons.push(`${skillMatch.length} of your skills match the job requirements`);
      }

      // Location preference
      if (userProfile.preferences.location) {
        if (job.location.toLowerCase().includes(userProfile.preferences.location.toLowerCase()) || job.remote) {
          score += 20;
          reasons.push('Location preference matches');
        }
      }

      // Remote work preference
      if (userProfile.preferences.remoteWork && job.remote) {
        score += 15;
        reasons.push('Remote work option available');
      }

      // Job type preference
      if (userProfile.preferences.jobType && job.type.toLowerCase().includes(userProfile.preferences.jobType.toLowerCase())) {
        score += 15;
        reasons.push('Job type matches your preference');
      }

      // Experience level assessment
      let difficultyLevel: 'entry' | 'mid' | 'senior' = 'mid';
      if (job.title.toLowerCase().includes('senior') || job.title.toLowerCase().includes('lead')) {
        difficultyLevel = 'senior';
      } else if (job.title.toLowerCase().includes('junior') || job.title.toLowerCase().includes('entry')) {
        difficultyLevel = 'entry';
      }

      // Add base score for relevance
      score += 10;

      return {
        ...job,
        matchScore: Math.min(100, Math.max(0, Math.round(score))),
        matchReasons: reasons.length > 0 ? reasons : ['General relevance to your profile'],
        difficultyLevel
      };
    }).sort((a, b) => b.matchScore - a.matchScore).slice(0, 5);
  }
}

export const aiJobMatcher = new AIJobMatcherService();
