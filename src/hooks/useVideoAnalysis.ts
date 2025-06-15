
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface VideoAnalysisResponse {
  data?: any;
  error?: string;
  analysis?: string;
  confidence_score?: number;
  speaking_quality?: {
    clarity: number;
    pace: number;
    confidence: number;
    content_quality: number;
  };
  recommendations?: string[];
  strengths?: string[];
  areas_for_improvement?: string[];
  metadata?: {
    generated_at: string;
    model_used: string;
  };
}

export const useVideoAnalysis = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeVideo = async (videoBlob: Blob): Promise<VideoAnalysisResponse> => {
    setLoading(true);
    setError(null);

    try {
      // Convert blob to base64
      const arrayBuffer = await videoBlob.arrayBuffer();
      const base64Video = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));

      const { data, error: functionError } = await supabase.functions.invoke('video-analyzer', {
        body: { 
          video: base64Video,
          mimeType: videoBlob.type
        }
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

  return {
    loading,
    error,
    analyzeVideo
  };
};
