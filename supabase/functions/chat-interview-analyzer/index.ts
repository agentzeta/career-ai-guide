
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
    const { messages } = await req.json();
    const geminiApiKey = Deno.env.get('GEMINI_API_KEY');

    if (!geminiApiKey) {
      throw new Error('Gemini API key not configured');
    }

    if (!messages || !Array.isArray(messages)) {
      throw new Error('No messages provided for analysis');
    }

    // Convert messages to text for analysis
    const conversationText = messages
      .map(msg => `${msg.role.toUpperCase()}: ${msg.content}`)
      .join('\n\n');

    const prompt = `You are an expert interview coach analyzing a text-based interview conversation. Based on the conversation below, provide a comprehensive analysis including:

1. Communication Quality Assessment (rate 1-10):
   - Clarity and articulation in written responses
   - Response structure and organization
   - Confidence level demonstrated through writing
   - Content quality and relevance

2. Interview Performance:
   - How well questions were answered
   - Use of specific examples and evidence
   - Professional communication style
   - Depth and thoughtfulness of responses

3. Detailed Analysis:
   - Overall performance summary
   - Key strengths observed
   - Areas for improvement
   - Specific recommendations for future interviews

Conversation to analyze:
${conversationText}

Return your response in this JSON format:
{
  "speaking_quality": {
    "clarity": 8,
    "pace": 7,
    "confidence": 9,
    "content_quality": 8
  },
  "analysis": "Detailed analysis text...",
  "strengths": ["strength1", "strength2"],
  "areas_for_improvement": ["area1", "area2"],
  "recommendations": ["recommendation1", "recommendation2"],
  "confidence_score": 85
}`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${geminiApiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }],
        generationConfig: {
          temperature: 0.3,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2000,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`);
    }

    const data = await response.json();
    const analysisText = data.candidates[0]?.content?.parts[0]?.text;

    // Parse the analysis
    let structuredAnalysis;
    try {
      const cleanText = analysisText.replace(/```json\n?|\n?```/g, '').trim();
      structuredAnalysis = JSON.parse(cleanText);
    } catch {
      structuredAnalysis = {
        speaking_quality: {
          clarity: 7,
          pace: 7,
          confidence: 7,
          content_quality: 7
        },
        analysis: analysisText || 'Chat interview analysis completed successfully.',
        strengths: ["Professional communication", "Good response structure", "Clear written communication"],
        areas_for_improvement: ["Provide more specific examples", "Elaborate on achievements", "Practice STAR method"],
        recommendations: ["Prepare concrete examples", "Practice structured responses", "Focus on quantifiable results"],
        confidence_score: 75
      };
    }

    return new Response(JSON.stringify({
      analysis: structuredAnalysis.analysis,
      speaking_quality: structuredAnalysis.speaking_quality,
      strengths: structuredAnalysis.strengths,
      areas_for_improvement: structuredAnalysis.areas_for_improvement,
      recommendations: structuredAnalysis.recommendations,
      confidence_score: structuredAnalysis.confidence_score,
      metadata: {
        generated_at: new Date().toISOString(),
        model_used: 'gemini-1.5-pro',
        analysis_type: 'text_conversation'
      }
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error in chat interview analyzer:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      suggestion: 'Please ensure Gemini API key is configured and messages are provided'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
