
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface AIResponse {
  data?: any;
  error?: string;
  analysis?: string;  // Add analysis property
  resources?: string; // Add resources property
  curriculum?: string; // Add curriculum property
  metadata?: {
    generated_at: string;
    agents_used?: string[];
    agent_used?: string;
  };
}

export const useAIOrchestrator = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const callAIAgent = async (action: string, payload: any): Promise<AIResponse> => {
    setLoading(true);
    setError(null);

    try {
      const { data, error: functionError } = await supabase.functions.invoke('ai-orchestrator', {
        body: { action, payload }
      });

      if (functionError) {
        throw new Error(functionError.message);
      }

      setLoading(false);
      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      setLoading(false);
      return { error: errorMessage };
    }
  };

  const generateLearningPath = async (assessmentResults: any, userGoals: string, timeFrame: string) => {
    return callAIAgent('generate_learning_path', {
      assessmentResults,
      userGoals,
      timeFrame
    });
  };

  const curateResources = async (learningPath: string, skillLevel: string, preferences: any) => {
    return callAIAgent('curate_resources', {
      learningPath,
      skillLevel,
      preferences
    });
  };

  const analyzeSkills = async (responses: any, domain: string) => {
    return callAIAgent('analyze_skills', {
      responses,
      domain
    });
  };

  return {
    loading,
    error,
    generateLearningPath,
    curateResources,
    analyzeSkills
  };
};
