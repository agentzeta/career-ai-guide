
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bot, Brain, Target, Sparkles, CheckCircle, AlertTriangle } from 'lucide-react';

interface MultiAgentResumeSystemProps {
  resumeData?: any;
  onSuggestionApply?: (suggestion: any) => void;
}

const MultiAgentResumeSystem: React.FC<MultiAgentResumeSystemProps> = ({ 
  resumeData = {}, 
  onSuggestionApply = () => {} 
}) => {
  const [activeAgent, setActiveAgent] = useState<'builder' | 'analyzer' | 'enhancer'>('analyzer');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const agents = [
    {
      id: 'builder',
      name: 'Resume Builder Agent',
      icon: Bot,
      description: 'Helps structure and format your resume',
      color: 'bg-blue-100 text-blue-700'
    },
    {
      id: 'analyzer',
      name: 'Resume Analyzer Agent',
      icon: Brain,
      description: 'Analyzes strengths, weaknesses, and ATS compatibility',
      color: 'bg-purple-100 text-purple-700'
    },
    {
      id: 'enhancer',
      name: 'Resume Enhancer Agent',
      icon: Target,
      description: 'Provides specific improvement suggestions',
      color: 'bg-green-100 text-green-700'
    }
  ];

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const mockAnalysis = {
      overallScore: 78,
      strengths: [
        'Clear professional summary',
        'Quantifiable achievements',
        'Relevant technical skills',
        'Good formatting structure'
      ],
      weaknesses: [
        'Missing action verbs in experience',
        'No specific metrics in some roles',
        'Keywords not optimized for ATS',
        'Education section could be more detailed'
      ],
      suggestions: [
        {
          section: 'experience',
          issue: 'Weak action verbs',
          suggestion: 'Replace "Worked on" with "Developed", "Led", or "Implemented"',
          example: 'Instead of "Worked on mobile app", use "Developed mobile app increasing user engagement by 25%"',
          priority: 'high'
        },
        {
          section: 'skills',
          issue: 'Missing industry keywords',
          suggestion: 'Add trending technologies for your field',
          example: 'Consider adding: React, Node.js, AWS, Docker, Kubernetes',
          priority: 'medium'
        }
      ],
      atsScore: 72,
      keywordMatches: 15,
      recommendedKeywords: ['JavaScript', 'React', 'Node.js', 'AWS', 'Agile']
    };
    
    setAnalysis(mockAnalysis);
    setIsAnalyzing(false);
  };

  const renderAnalyzerAgent = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">AI Resume Analysis</h3>
        <Button onClick={runAnalysis} disabled={isAnalyzing}>
          {isAnalyzing ? (
            <>
              <div className="animate-spin w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full mr-2"></div>
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Run Analysis
            </>
          )}
        </Button>
      </div>

      {analysis && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">{analysis.overallScore}%</div>
              <div className="text-sm text-gray-600">Overall Score</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{analysis.atsScore}%</div>
              <div className="text-sm text-gray-600">ATS Score</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{analysis.keywordMatches}</div>
              <div className="text-sm text-gray-600">Keywords</div>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-4">
              <h4 className="font-semibold text-green-700 flex items-center mb-3">
                <CheckCircle className="w-5 h-5 mr-2" />
                Strengths
              </h4>
              <ul className="space-y-2">
                {analysis.strengths.map((strength: string, index: number) => (
                  <li key={index} className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    {strength}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-4">
              <h4 className="font-semibold text-orange-700 flex items-center mb-3">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Areas to Improve
              </h4>
              <ul className="space-y-2">
                {analysis.weaknesses.map((weakness: string, index: number) => (
                  <li key={index} className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
                    {weakness}
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <Card className="p-4">
            <h4 className="font-semibold mb-3">AI Suggestions</h4>
            <div className="space-y-4">
              {analysis.suggestions.map((suggestion: any, index: number) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{suggestion.issue}</span>
                    <Badge variant={suggestion.priority === 'high' ? 'destructive' : 'secondary'}>
                      {suggestion.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{suggestion.suggestion}</p>
                  <p className="text-xs text-gray-500 italic">{suggestion.example}</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-2"
                    onClick={() => onSuggestionApply(suggestion)}
                  >
                    Apply Suggestion
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );

  return (
    <Card className="p-6">
      <div className="flex items-center space-x-4 mb-6">
        {agents.map((agent) => {
          const Icon = agent.icon;
          return (
            <Button
              key={agent.id}
              variant={activeAgent === agent.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveAgent(agent.id as any)}
              className="flex items-center gap-2"
            >
              <Icon className="w-4 h-4" />
              {agent.name.split(' ')[0]}
            </Button>
          );
        })}
      </div>

      {activeAgent === 'analyzer' && renderAnalyzerAgent()}
      {activeAgent === 'builder' && (
        <div className="text-center py-8">
          <Bot className="w-16 h-16 mx-auto text-blue-500 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Resume Builder Agent</h3>
          <p className="text-gray-600">Coming soon - AI-powered resume building assistance</p>
        </div>
      )}
      {activeAgent === 'enhancer' && (
        <div className="text-center py-8">
          <Target className="w-16 h-16 mx-auto text-green-500 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Resume Enhancer Agent</h3>
          <p className="text-gray-600">Coming soon - Advanced enhancement suggestions</p>
        </div>
      )}
    </Card>
  );
};

export default MultiAgentResumeSystem;
