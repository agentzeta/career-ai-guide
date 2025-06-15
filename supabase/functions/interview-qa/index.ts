
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { question, analysisContext } = await req.json();
    const geminiApiKey = Deno.env.get('GEMINI_API_KEY');

    if (!geminiApiKey) {
      throw new Error('Gemini API key not configured');
    }

    if (!question) {
      throw new Error('No question provided');
    }

    const prompt = `You are an expert interview coach AI assistant. A user has completed a video interview practice session and received analysis results. They now have a question about their performance or interview techniques in general.

Analysis Context:
${analysisContext ? JSON.stringify(analysisContext, null, 2) : 'No specific analysis context provided'}

User Question: ${question}

Please provide a helpful, encouraging, and actionable response. Be specific and reference their analysis when relevant. Keep your response conversational and supportive while being professional.`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${geminiApiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1000,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`);
    }

    const data = await response.json();
    const answer = data.candidates[0]?.content?.parts[0]?.text;

    return new Response(JSON.stringify({
      answer: answer || 'I apologize, but I was unable to generate a response. Please try rephrasing your question.',
      timestamp: new Date().toISOString()
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error in interview-qa function:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      answer: 'I apologize, but I encountered an error processing your question. Please try again.'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
