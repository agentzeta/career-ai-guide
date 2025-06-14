
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface DataResponse {
  data?: any;
  error?: string;
  sources_used?: string[];
}

export const useExternalData = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const callDataIntegrator = async (action: string, payload: any): Promise<DataResponse> => {
    setLoading(true);
    setError(null);

    try {
      const { data, error: functionError } = await supabase.functions.invoke('external-data-integrator', {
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

  const getAvailableAPIs = async () => {
    return callDataIntegrator('get_available_apis', {});
  };

  const fetchCourses = async (skills: string[], level: string, duration: string) => {
    return callDataIntegrator('fetch_courses', {
      skills,
      level,
      duration
    });
  };

  const fetchJobs = async (jobSkills: string[], location: string, experience: string) => {
    return callDataIntegrator('fetch_jobs', {
      jobSkills,
      location,
      experience
    });
  };

  const fetchSkillTrends = async (targetSkills: string[]) => {
    return callDataIntegrator('fetch_skill_trends', {
      targetSkills
    });
  };

  return {
    loading,
    error,
    getAvailableAPIs,
    fetchCourses,
    fetchJobs,
    fetchSkillTrends
  };
};
