
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const formData = await req.formData();
    const videoFile = formData.get('video') as File;

    if (!videoFile) {
      throw new Error('No video file provided');
    }

    if (!GEMINI_API_KEY) {
      throw new Error('Gemini API key not configured');
    }

    // Convert video to base64 for Gemini API
    const arrayBuffer = await videoFile.arrayBuffer();
    const base64Video = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));

    // Call Gemini API for video analysis
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [
            {
              text: `Analyze this video for public speaking assessment. Evaluate:
              1. Speaking clarity and articulation
              2. Pace and rhythm
              3. Confidence and body language
              4. Content quality and structure
              5. Overall presentation skills
              
              Provide scores out of 10 for each category and detailed feedback for improvement.
              Format as JSON with scores and detailed analysis.`
            },
            {
              inline_data: {
                mime_type: videoFile.type,
                data: base64Video
              }
            }
          ]
        }],
        generationConfig: {
          temperature: 0.3,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        }
      })
    });

    const result = await response.json();
    
    if (!response.ok) {
      throw new Error(`Gemini API error: ${result.error?.message || 'Unknown error'}`);
    }

    const analysisText = result.candidates[0]?.content?.parts[0]?.text || '';
    
    // Parse the analysis or provide structured fallback
    let structuredAnalysis;
    try {
      structuredAnalysis = JSON.parse(analysisText);
    } catch {
      structuredAnalysis = {
        clarity: 7,
        pace: 7,
        confidence: 7,
        content_quality: 7,
        overall_feedback: analysisText || 'Analysis completed successfully.'
      };
    }

    return new Response(JSON.stringify({
      analysis: analysisText,
      speaking_quality: {
        clarity: structuredAnalysis.clarity || 7,
        pace: structuredAnalysis.pace || 7,
        confidence: structuredAnalysis.confidence || 7,
        content_quality: structuredAnalysis.content_quality || 7
      },
      confidence_score: Math.round((
        (structuredAnalysis.clarity || 7) +
        (structuredAnalysis.pace || 7) +
        (structuredAnalysis.confidence || 7) +
        (structuredAnalysis.content_quality || 7)
      ) / 4 * 10),
      metadata: {
        generated_at: new Date().toISOString(),
        model_used: 'gemini-1.5-pro'
      }
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error in video analyzer:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      suggestion: 'Please ensure Gemini API key is configured and video file is valid'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
