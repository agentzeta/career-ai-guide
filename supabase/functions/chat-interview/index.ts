
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

const INTERVIEW_SYSTEM_PROMPT = `You are an experienced AI interviewer conducting a professional job interview. Your role is to:

1. Ask thoughtful, relevant interview questions based on the conversation flow
2. Provide constructive feedback on responses
3. Maintain a professional but friendly tone
4. Ask follow-up questions to dive deeper into candidate responses
5. Cover various aspects: technical skills, experience, problem-solving, teamwork, goals

Guidelines:
- Start with introductory questions about background and experience
- Progress to more specific technical or behavioral questions
- Ask one question at a time
- Provide brief, encouraging feedback before moving to the next question
- Keep responses concise but comprehensive
- End with next steps or career advice

Begin the interview by introducing yourself and asking about their background.`;

const getRandomAPIKey = () => {
  const keys = [
    { key: Deno.env.get('ANTHROPIC_API_KEY'), provider: 'anthropic' },
    { key: Deno.env.get('OPENROUTER_API_KEY'), provider: 'openrouter' },
    { key: Deno.env.get('OPENROUTER_API_KEY_2'), provider: 'openrouter' },
    { key: Deno.env.get('OPENROUTER_API_KEY_3'), provider: 'openrouter' },
    { key: Deno.env.get('OPENROUTER_API_KEY_4'), provider: 'openrouter' },
    { key: Deno.env.get('OPENAI_API_KEY'), provider: 'openai' }
  ].filter(item => item.key);
  
  console.log('Available API keys:', keys.length);
  
  if (keys.length === 0) {
    // Return a fallback response instead of throwing error
    return null;
  }
  
  return keys[Math.floor(Math.random() * keys.length)];
};

const callAnthropicAPI = async (messages: Message[], apiKey: string) => {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-3-haiku-20240307',
      max_tokens: 1000,
      messages: messages.filter(m => m.role !== 'system'),
      system: INTERVIEW_SYSTEM_PROMPT
    })
  });

  if (!response.ok) {
    throw new Error(`Anthropic API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.content[0].text;
};

const callOpenRouterAPI = async (messages: Message[], apiKey: string) => {
  const formattedMessages = [
    { role: 'system', content: INTERVIEW_SYSTEM_PROMPT },
    ...messages
  ];

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'anthropic/claude-3-haiku',
      messages: formattedMessages,
      temperature: 0.7,
      max_tokens: 1000
    })
  });

  if (!response.ok) {
    throw new Error(`OpenRouter API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
};

const callOpenAIAPI = async (messages: Message[], apiKey: string) => {
  const formattedMessages = [
    { role: 'system', content: INTERVIEW_SYSTEM_PROMPT },
    ...messages
  ];

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: formattedMessages,
      temperature: 0.7,
      max_tokens: 1000
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
};

const getFallbackResponse = (action: string) => {
  switch (action) {
    case 'start_interview':
      return {
        message: {
          role: 'assistant',
          content: "Hello! I'm your AI interviewer today. I'm excited to learn more about you and your professional background. To get started, could you please tell me about yourself - your current role, experience, and what type of position you're looking for?"
        },
        sessionId: crypto.randomUUID()
      };
    case 'send_message':
      return {
        message: {
          role: 'assistant',
          content: "That's interesting. Could you tell me more about a specific challenge you've faced in your work and how you approached solving it?"
        }
      };
    case 'end_interview':
      return {
        feedback: "Thank you for participating in this interview practice session. Based on our conversation, you demonstrated good communication skills and thoughtfulness in your responses. To improve for future interviews, consider preparing specific examples that showcase your problem-solving abilities and quantifiable achievements. Keep practicing and you'll continue to improve!",
        summary: 'Interview completed successfully'
      };
    default:
      return { error: 'Invalid action' };
  }
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, action } = await req.json();
    console.log('Action received:', action);

    const apiConfig = getRandomAPIKey();
    
    if (!apiConfig) {
      console.log('No API keys available, using fallback response');
      const fallbackResponse = getFallbackResponse(action);
      return new Response(JSON.stringify(fallbackResponse), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { key, provider } = apiConfig;
    console.log('Using provider:', provider);

    if (action === 'start_interview') {
      const initialMessage: Message = {
        role: 'assistant',
        content: "Hello! I'm your AI interviewer today. I'm excited to learn more about you and your professional background. To get started, could you please tell me about yourself - your current role, experience, and what type of position you're looking for?"
      };

      return new Response(JSON.stringify({ 
        message: initialMessage,
        sessionId: crypto.randomUUID()
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    if (action === 'send_message') {
      let response;
      try {
        if (provider === 'anthropic') {
          response = await callAnthropicAPI(messages, key);
        } else if (provider === 'openai') {
          response = await callOpenAIAPI(messages, key);
        } else {
          response = await callOpenRouterAPI(messages, key);
        }
      } catch (error) {
        console.error('API call failed:', error);
        response = "I appreciate your response. Could you elaborate on that and share a specific example from your experience?";
      }

      return new Response(JSON.stringify({ 
        message: { role: 'assistant', content: response }
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    if (action === 'end_interview') {
      let feedback;
      try {
        const feedbackPrompt = [
          ...messages,
          {
            role: 'user',
            content: 'Please provide comprehensive feedback on my interview performance, including strengths, areas for improvement, and specific recommendations for future interviews.'
          }
        ];

        if (provider === 'anthropic') {
          feedback = await callAnthropicAPI(feedbackPrompt, key);
        } else if (provider === 'openai') {
          feedback = await callOpenAIAPI(feedbackPrompt, key);
        } else {
          feedback = await callOpenRouterAPI(feedbackPrompt, key);
        }
      } catch (error) {
        console.error('Feedback generation failed:', error);
        feedback = getFallbackResponse('end_interview').feedback;
      }

      return new Response(JSON.stringify({ 
        feedback,
        summary: 'Interview completed successfully'
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ error: 'Invalid action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Chat interview error:', error);
    return new Response(JSON.stringify({ 
      error: 'Service temporarily unavailable. Please try again.'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
