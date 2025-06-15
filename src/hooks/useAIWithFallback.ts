
import { useState } from 'react';
import { getAPIKey } from '@/utils/apiKeyManager';
import { useAIOrchestrator } from './useAIOrchestrator';

export const useAIWithFallback = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { analyzeSkills } = useAIOrchestrator();

  const callAI = async (prompt: string, options: {
    maxTokens?: number;
    temperature?: number;
    preferredProvider?: 'openai' | 'anthropic' | 'gemini';
  } = {}) => {
    setLoading(true);
    setError(null);

    const { maxTokens = 1000, temperature = 0.7, preferredProvider = 'openai' } = options;

    try {
      // Try preferred provider first
      const preferredKey = await getAPIKey(preferredProvider);
      
      if (preferredKey) {
        const result = await callProvider(preferredProvider, preferredKey, prompt, maxTokens, temperature);
        if (result) {
          setLoading(false);
          return result;
        }
      }

      // Try other providers as fallbacks
      const providers = ['openai', 'anthropic', 'gemini'].filter(p => p !== preferredProvider);
      
      for (const provider of providers) {
        const key = await getAPIKey(provider);
        if (key) {
          const result = await callProvider(provider, key, prompt, maxTokens, temperature);
          if (result) {
            setLoading(false);
            return result;
          }
        }
      }

      // Final fallback to edge function
      const edgeFunctionResult = await analyzeSkills({ prompt }, 'General AI Request');
      setLoading(false);
      return edgeFunctionResult.analysis || 'Unable to generate AI response';

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      setLoading(false);
      throw new Error(errorMessage);
    }
  };

  const callProvider = async (
    provider: string, 
    apiKey: string, 
    prompt: string, 
    maxTokens: number, 
    temperature: number
  ): Promise<string | null> => {
    try {
      switch (provider) {
        case 'openai':
          return await callOpenAI(apiKey, prompt, maxTokens, temperature);
        case 'anthropic':
          return await callAnthropic(apiKey, prompt, maxTokens, temperature);
        case 'gemini':
          return await callGemini(apiKey, prompt, maxTokens, temperature);
        default:
          return null;
      }
    } catch (error) {
      console.error(`${provider} API call failed:`, error);
      return null;
    }
  };

  const callOpenAI = async (apiKey: string, prompt: string, maxTokens: number, temperature: number) => {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        temperature,
        max_tokens: maxTokens
      })
    });

    if (response.ok) {
      const data = await response.json();
      return data.choices[0]?.message?.content || '';
    }
    return null;
  };

  const callAnthropic = async (apiKey: string, prompt: string, maxTokens: number, temperature: number) => {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307',
        max_tokens: maxTokens,
        temperature,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (response.ok) {
      const data = await response.json();
      return data.content[0]?.text || '';
    }
    return null;
  };

  const callGemini = async (apiKey: string, prompt: string, maxTokens: number, temperature: number) => {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }],
        generationConfig: {
          temperature,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: maxTokens,
        }
      })
    });

    if (response.ok) {
      const data = await response.json();
      return data.candidates[0]?.content?.parts[0]?.text || '';
    }
    return null;
  };

  return {
    loading,
    error,
    callAI
  };
};
