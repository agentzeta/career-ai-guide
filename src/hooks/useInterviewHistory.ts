
import { useState, useEffect } from 'react';

interface InterviewAnalysis {
  id: string;
  analysis?: string;
  speaking_quality?: {
    clarity: number;
    pace: number;
    confidence: number;
    content_quality: number;
  };
  strengths?: string[];
  areas_for_improvement?: string[];
  recommendations?: string[];
  confidence_score?: number;
  metadata?: {
    generated_at: string;
    model_used: string;
  };
  timestamp: number;
  type: 'video' | 'chat';
}

export const useInterviewHistory = () => {
  const [latestAnalysis, setLatestAnalysis] = useState<InterviewAnalysis | null>(null);

  const saveAnalysis = (analysis: any, type: 'video' | 'chat') => {
    const analysisWithMetadata: InterviewAnalysis = {
      id: Date.now().toString(),
      ...analysis,
      timestamp: Date.now(),
      type
    };
    
    localStorage.setItem('latest_interview_analysis', JSON.stringify(analysisWithMetadata));
    setLatestAnalysis(analysisWithMetadata);
  };

  const getLatestAnalysis = (): InterviewAnalysis | null => {
    const stored = localStorage.getItem('latest_interview_analysis');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return null;
      }
    }
    return null;
  };

  useEffect(() => {
    const latest = getLatestAnalysis();
    setLatestAnalysis(latest);
  }, []);

  return {
    latestAnalysis,
    saveAnalysis,
    getLatestAnalysis
  };
};
