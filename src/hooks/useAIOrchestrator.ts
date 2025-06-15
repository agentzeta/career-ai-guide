
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { getAPIKey } from '@/utils/apiKeyManager';

interface AIResponse {
  data?: any;
  error?: string;
  analysis?: string;
  resources?: string;
  curriculum?: string;
  metadata?: {
    generated_at: string;
    agents_used?: string[];
    agent_used?: string;
  };
}

export const useAIOrchestrator = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const callAIWithFallback = async (prompt: string, action: string = 'general') => {
    // Try user's API keys first as fallback
    const openaiKey = await getAPIKey('openai');
    const anthropicKey = await getAPIKey('anthropic');
    const geminiKey = await getAPIKey('gemini');
    
    // Try OpenAI first if available
    if (openaiKey) {
      try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${openaiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.7,
            max_tokens: 4000
          })
        });

        if (response.ok) {
          const data = await response.json();
          return {
            analysis: data.choices[0]?.message?.content || '',
            metadata: {
              generated_at: new Date().toISOString(),
              agent_used: 'openai-user-key'
            }
          };
        }
      } catch (error) {
        console.error('OpenAI fallback failed:', error);
      }
    }

    // Try Anthropic if OpenAI fails
    if (anthropicKey) {
      try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': anthropicKey,
            'anthropic-version': '2023-06-01'
          },
          body: JSON.stringify({
            model: 'claude-3-haiku-20240307',
            max_tokens: 4000,
            temperature: 0.7,
            messages: [{ role: 'user', content: prompt }]
          })
        });

        if (response.ok) {
          const data = await response.json();
          return {
            analysis: data.content[0]?.text || '',
            metadata: {
              generated_at: new Date().toISOString(),
              agent_used: 'anthropic-user-key'
            }
          };
        }
      } catch (error) {
        console.error('Anthropic fallback failed:', error);
      }
    }

    // Try Gemini if others fail
    if (geminiKey) {
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${geminiKey}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: prompt
              }]
            }],
            generationConfig: {
              temperature: 0.7,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 4000,
            }
          })
        });

        if (response.ok) {
          const data = await response.json();
          return {
            analysis: data.candidates[0]?.content?.parts[0]?.text || '',
            metadata: {
              generated_at: new Date().toISOString(),
              agent_used: 'gemini-user-key'
            }
          };
        }
      } catch (error) {
        console.error('Gemini fallback failed:', error);
      }
    }

    // If no user keys work, fall back to Supabase edge function
    throw new Error('No working API keys available. Please add your API keys in Settings.');
  };

  const callAIAgent = async (action: string, payload: any): Promise<AIResponse> => {
    setLoading(true);
    setError(null);

    try {
      // First try the Supabase edge function
      const { data, error: functionError } = await supabase.functions.invoke('ai-orchestrator', {
        body: { action, payload }
      });

      if (functionError) {
        // If edge function fails, try user API keys as fallback
        console.log('Edge function failed, trying user API keys as fallback...');
        
        let prompt = '';
        switch (action) {
          case 'analyze_skills':
            prompt = `Analyze these skill assessment responses: ${JSON.stringify(payload.responses)} for domain: ${payload.domain}. Provide comprehensive skill analysis with competency levels, strengths, improvement areas, and specific recommendations.`;
            break;
          case 'generate_learning_path':
            prompt = `Create a learning path based on assessment: ${JSON.stringify(payload.assessmentResults)}, goals: ${payload.userGoals}, timeframe: ${payload.timeFrame}. Include structured modules, timeline, and resources.`;
            break;
          case 'curate_resources':
            prompt = `Curate learning resources for: ${payload.learningPath}, skill level: ${payload.skillLevel}, preferences: ${JSON.stringify(payload.preferences)}. Include specific courses, books, and tools.`;
            break;
          default:
            prompt = `Process this AI request: ${JSON.stringify(payload)}`;
        }

        const fallbackResult = await callAIWithFallback(prompt, action);
        setLoading(false);
        return fallbackResult;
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
