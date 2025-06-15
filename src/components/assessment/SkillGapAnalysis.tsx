
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  Target, 
  AlertTriangle, 
  CheckCircle, 
  Brain,
  Loader2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface SkillGapAnalysisProps {
  careerGoals: string[];
  currentSkills: string[];
  technicalSkills: any;
  certifications: string[];
}

const SkillGapAnalysis = ({ careerGoals, currentSkills, technicalSkills, certifications }: SkillGapAnalysisProps) => {
  const [analysis, setAnalysis] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showStrengthsDetail, setShowStrengthsDetail] = useState(false);
  const [showGapsDetail, setShowGapsDetail] = useState(false);
  const [strengthsDetail, setStrengthsDetail] = useState('');
  const [gapsDetail, setGapsDetail] = useState('');
  const [isLoadingStrengths, setIsLoadingStrengths] = useState(false);
  const [isLoadingGaps, setIsLoadingGaps] = useState(false);

  useEffect(() => {
    if (careerGoals.length > 0 || currentSkills.length > 0) {
      analyzeSkills();
    }
  }, [careerGoals, currentSkills, technicalSkills, certifications]);

  const analyzeSkills = async () => {
    setIsLoading(true);
    try {
      // Simulate analysis - in real app, this would call an AI service
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockAnalysis = {
        overallScore: 72,
        strengths: currentSkills.slice(0, 5),
        gaps: ['Advanced Data Structures', 'System Design', 'Cloud Architecture', 'Machine Learning', 'DevOps'],
        recommendations: [
          'Focus on system design principles for senior roles',
          'Gain hands-on experience with cloud platforms',
          'Practice algorithmic problem-solving',
          'Build portfolio projects showcasing your skills'
        ]
      };
      
      setAnalysis(mockAnalysis);
    } catch (error) {
      console.error('Error analyzing skills:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateStrengthsDetail = async () => {
    setIsLoadingStrengths(true);
    try {
      const prompt = `Based on the user's strengths: ${analysis.strengths.join(', ')}, provide a detailed analysis of how these strengths position them well for their career goals: ${careerGoals.join(', ')}. Write in a flowing, encouraging tone.`;
      
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer sk-or-v1-c5d1c6e8f3a4b2d9e7f1a8c3b6d4e9f2a7c1b5d8e3f6a9c2b7d1e4f8a3c6b9d2e5f1a4c7b3d6e9f2',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'meta-llama/llama-3.2-3b-instruct:free',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 300,
          temperature: 0.7
        })
      });

      if (response.ok) {
        const data = await response.json();
        setStrengthsDetail(data.choices[0]?.message?.content || 'Your strengths show a solid foundation for your career goals.');
      } else {
        setStrengthsDetail('Your current strengths demonstrate strong potential and provide an excellent foundation for achieving your career objectives.');
      }
      setShowStrengthsDetail(true);
    } catch (error) {
      console.error('Error generating strengths detail:', error);
      setStrengthsDetail('Your current strengths demonstrate strong potential and provide an excellent foundation for achieving your career objectives.');
      setShowStrengthsDetail(true);
    } finally {
      setIsLoadingStrengths(false);
    }
  };

  const generateGapsDetail = async () => {
    setIsLoadingGaps(true);
    try {
      const prompt = `Based on the skill gaps: ${analysis.gaps.join(', ')}, provide detailed recommendations and a learning roadmap for the user to address these gaps for their career goals: ${careerGoals.join(', ')}. Write in a helpful, actionable tone.`;
      
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer sk-or-v1-c5d1c6e8f3a4b2d9e7f1a8c3b6d4e9f2a7c1b5d8e3f6a9c2b7d1e4f8a3c6b9d2e5f1a4c7b3d6e9f2',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'meta-llama/llama-3.2-3b-instruct:free',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 400,
          temperature: 0.7
        })
      });

      if (response.ok) {
        const data = await response.json();
        setGapsDetail(data.choices[0]?.message?.content || 'Focus on structured learning and hands-on practice to bridge these skill gaps.');
      } else {
        setGapsDetail('Focus on structured learning and hands-on practice to bridge these skill gaps. Consider online courses, projects, and mentorship opportunities.');
      }
      setShowGapsDetail(true);
    } catch (error) {
      console.error('Error generating gaps detail:', error);
      setGapsDetail('Focus on structured learning and hands-on practice to bridge these skill gaps. Consider online courses, projects, and mentorship opportunities.');
      setShowGapsDetail(true);
    } finally {
      setIsLoadingGaps(false);
    }
  };

  if (isLoading) {
    return (
      <Card className="p-8 text-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
        <h3 className="text-xl font-light text-gray-900 mb-2">Analyzing Your Skills</h3>
        <p className="text-gray-600">AI is processing your profile and identifying skill gaps...</p>
      </Card>
    );
  }

  if (!analysis) {
    return (
      <Card className="p-8 text-center">
        <Brain className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-light text-gray-900 mb-2">No Analysis Available</h3>
        <p className="text-gray-600">Complete the previous steps to see your skill gap analysis.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <span className="text-2xl font-bold text-white">{analysis.overallScore}%</span>
          </div>
          <h3 className="text-2xl font-light text-gray-900 mb-2">Career Readiness Score</h3>
          <p className="text-gray-600">Based on your skills analysis for {careerGoals.join(', ')}</p>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Strengths */}
        <Card className="p-6 bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200">
          <div className="flex items-center mb-4">
            <CheckCircle className="w-6 h-6 text-emerald-600 mr-3" />
            <h4 className="text-xl font-light text-gray-900">Your Strengths</h4>
          </div>
          
          <div className="space-y-3 mb-4">
            {analysis.strengths.map((strength: string, index: number) => (
              <div key={index} className="flex items-center">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                <span className="text-emerald-800 font-medium">{strength}</span>
              </div>
            ))}
          </div>

          <Button
            onClick={generateStrengthsDetail}
            disabled={isLoadingStrengths}
            variant="outline"
            className="w-full border-emerald-300 text-emerald-700 hover:bg-emerald-100 mb-3"
          >
            {isLoadingStrengths ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                Tell me more
                {showStrengthsDetail ? <ChevronUp className="w-4 h-4 ml-2" /> : <ChevronDown className="w-4 h-4 ml-2" />}
              </>
            )}
          </Button>

          {showStrengthsDetail && strengthsDetail && (
            <div className="bg-white rounded-lg p-4 border border-emerald-200">
              <p className="text-sm text-gray-700 leading-relaxed">{strengthsDetail}</p>
            </div>
          )}
        </Card>

        {/* Areas to Strengthen */}
        <Card className="p-6 bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
          <div className="flex items-center mb-4">
            <Target className="w-6 h-6 text-orange-600 mr-3" />
            <h4 className="text-xl font-light text-gray-900">Areas to Strengthen</h4>
          </div>
          
          <div className="space-y-3 mb-4">
            {analysis.gaps.map((gap: string, index: number) => (
              <div key={index} className="flex items-center">
                <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                <span className="text-orange-800 font-medium">{gap}</span>
              </div>
            ))}
          </div>

          <Button
            onClick={generateGapsDetail}
            disabled={isLoadingGaps}
            variant="outline"
            className="w-full border-orange-300 text-orange-700 hover:bg-orange-100 mb-3"
          >
            {isLoadingGaps ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                Tell me more
                {showGapsDetail ? <ChevronUp className="w-4 h-4 ml-2" /> : <ChevronDown className="w-4 h-4 ml-2" />}
              </>
            )}
          </Button>

          {showGapsDetail && gapsDetail && (
            <div className="bg-white rounded-lg p-4 border border-orange-200">
              <p className="text-sm text-gray-700 leading-relaxed">{gapsDetail}</p>
            </div>
          )}
        </Card>
      </div>

      {/* Recommendations */}
      <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
        <div className="flex items-center mb-4">
          <TrendingUp className="w-6 h-6 text-purple-600 mr-3" />
          <h4 className="text-xl font-light text-gray-900">Personalized Recommendations</h4>
        </div>
        
        <div className="space-y-3">
          {analysis.recommendations.map((rec: string, index: number) => (
            <div key={index} className="flex items-start">
              <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                <span className="text-xs font-bold text-purple-600">{index + 1}</span>
              </div>
              <p className="text-purple-800 font-medium">{rec}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default SkillGapAnalysis;
