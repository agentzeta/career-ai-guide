
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface APIProvider {
  name: string;
  endpoint: string;
  models: string[];
  secretKey: string;
}

const getAPIProviders = (): APIProvider[] => {
  return [
    {
      name: 'anthropic',
      endpoint: 'https://api.anthropic.com/v1/messages',
      models: ['claude-3-sonnet-20240229', 'claude-3-haiku-20240307'],
      secretKey: Deno.env.get('ANTHROPIC_API_KEY') || ''
    },
    {
      name: 'openai',
      endpoint: 'https://api.openai.com/v1/chat/completions',
      models: ['gpt-4o-mini', 'gpt-4o'],
      secretKey: Deno.env.get('OPENAI_API_KEY') || ''
    },
    {
      name: 'openrouter',
      endpoint: 'https://openrouter.ai/api/v1/chat/completions',
      models: ['anthropic/claude-3-sonnet', 'meta-llama/llama-3.1-70b-instruct'],
      secretKey: Deno.env.get('OPENROUTER_API_KEY') || ''
    }
  ].filter(provider => provider.secretKey);
};

const rotateAPIKey = (): APIProvider => {
  const providers = getAPIProviders();
  if (providers.length === 0) {
    throw new Error('No API keys configured');
  }
  
  const randomIndex = Math.floor(Math.random() * providers.length);
  return providers[randomIndex];
};

const callAIProvider = async (provider: APIProvider, messages: any[], temperature = 0.7) => {
  console.log(`Using ${provider.name} for AI call`);
  
  if (provider.name === 'anthropic') {
    const response = await fetch(provider.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': provider.secretKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: provider.models[0],
        max_tokens: 4000,
        temperature,
        messages: messages.map(msg => ({
          role: msg.role === 'system' ? 'user' : msg.role,
          content: msg.role === 'system' ? `System: ${msg.content}` : msg.content
        }))
      })
    });
    
    const data = await response.json();
    return data.content[0].text;
  } else {
    // OpenAI/OpenRouter format
    const response = await fetch(provider.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${provider.secretKey}`
      },
      body: JSON.stringify({
        model: provider.models[0],
        messages,
        temperature,
        max_tokens: 4000
      })
    });
    
    const data = await response.json();
    return data.choices[0].message.content;
  }
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { action, payload } = await req.json();
    
    switch (action) {
      case 'generate_learning_path': {
        const { assessmentResults, userGoals, timeFrame } = payload;
        
        // Multi-agent approach: Assessment Analyzer + Curriculum Designer + Resource Curator
        const analysisAgent = rotateAPIKey();
        const curriculumAgent = rotateAPIKey();
        const resourceAgent = rotateAPIKey();
        
        // Agent 1: Analyze assessment results
        const analysisPrompt = [
          {
            role: 'system',
            content: 'You are an expert learning analyst. Analyze assessment results and identify skill gaps, strengths, and learning priorities.'
          },
          {
            role: 'user',
            content: `Assessment Results: ${JSON.stringify(assessmentResults)}
            User Goals: ${userGoals}
            Available Time: ${timeFrame}
            
            Provide a detailed analysis of:
            1. Current skill levels and gaps
            2. Learning priorities based on goals
            3. Recommended learning approach and sequence
            4. Time allocation suggestions`
          }
        ];
        
        const analysis = await callAIProvider(analysisAgent, analysisPrompt);
        
        // Agent 2: Design curriculum structure
        const curriculumPrompt = [
          {
            role: 'system',
            content: 'You are a curriculum design expert. Create detailed learning paths with modules, lessons, and projects.'
          },
          {
            role: 'user',
            content: `Based on this analysis: ${analysis}
            
            Create a structured learning path with:
            1. Learning modules (4-6 modules)
            2. Weekly breakdown with specific lessons
            3. Hands-on projects and assessments
            4. Prerequisites and dependencies
            5. Estimated time for each component
            
            Format as JSON with modules, lessons, and timeline.`
          }
        ];
        
        const curriculum = await callAIProvider(curriculumAgent, curriculumPrompt, 0.3);
        
        // Agent 3: Curate resources
        const resourcePrompt = [
          {
            role: 'system',
            content: 'You are a learning resource curator. Find and recommend the best courses, tutorials, books, and tools for each learning objective.'
          },
          {
            role: 'user',
            content: `For this curriculum: ${curriculum}
            
            Recommend specific resources for each module:
            1. Online courses (Coursera, edX, Udacity, etc.)
            2. Books and documentation
            3. Practice platforms and tools
            4. Video tutorials and lectures
            5. Community resources and forums
            
            Include direct links where possible and rate each resource 1-5 stars.`
          }
        ];
        
        const resources = await callAIProvider(resourceAgent, resourcePrompt);
        
        return new Response(JSON.stringify({
          analysis,
          curriculum,
          resources,
          metadata: {
            generated_at: new Date().toISOString(),
            agents_used: [analysisAgent.name, curriculumAgent.name, resourceAgent.name]
          }
        }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      case 'curate_resources': {
        const { learningPath, skillLevel, preferences } = payload;
        
        const agent = rotateAPIKey();
        const prompt = [
          {
            role: 'system',
            content: 'You are an expert learning resource curator with access to comprehensive knowledge of educational platforms, courses, and materials across all domains.'
          },
          {
            role: 'user',
            content: `Learning Path: ${learningPath}
            Current Skill Level: ${skillLevel}
            Learning Preferences: ${preferences}
            
            Provide highly curated, specific resource recommendations including:
            1. Best online courses with exact names and platforms
            2. Essential books and documentation
            3. Practice platforms and coding challenges
            4. Video series and tutorials
            5. Tools and software needed
            6. Community resources and mentorship opportunities
            
            For each resource, include:
            - Exact title and provider
            - Difficulty level
            - Estimated time commitment
            - Cost (free/paid)
            - Quality rating and why it's recommended
            - Prerequisites if any`
          }
        ];
        
        const curatedResources = await callAIProvider(agent, prompt);
        
        return new Response(JSON.stringify({
          resources: curatedResources,
          metadata: {
            generated_at: new Date().toISOString(),
            agent_used: agent.name
          }
        }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      case 'analyze_skills': {
        const { responses, domain } = payload;
        
        const agent = rotateAPIKey();
        const prompt = [
          {
            role: 'system',
            content: 'You are an expert skill assessment analyst. Analyze responses to provide detailed skill evaluation and personalized recommendations.'
          },
          {
            role: 'user',
            content: `User Responses: ${JSON.stringify(responses)}
            Domain: ${domain}
            
            Provide comprehensive skill analysis:
            1. Current competency levels by skill area
            2. Strengths and improvement areas
            3. Industry benchmarking
            4. Market demand analysis for identified skills
            5. Specific learning recommendations
            6. Career advancement opportunities
            7. Timeline for skill development goals
            
            Be specific and actionable in recommendations.`
          }
        ];
        
        const analysis = await callAIProvider(agent, prompt);
        
        return new Response(JSON.stringify({
          analysis,
          metadata: {
            generated_at: new Date().toISOString(),
            agent_used: agent.name
          }
        }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      default:
        return new Response(JSON.stringify({ error: 'Unknown action' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
  } catch (error) {
    console.error('Error in AI orchestrator:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      suggestion: 'Please ensure API keys are configured in Supabase Edge Function Secrets'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
