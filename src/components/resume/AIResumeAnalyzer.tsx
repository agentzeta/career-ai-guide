
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Sparkles, ChevronDown, ChevronUp, CheckCircle, AlertCircle, Info } from 'lucide-react';

interface AIResumeAnalyzerProps {
  resumeData?: any;
  onSuggestionApply?: (field: string, value: string) => void;
}

const AIResumeAnalyzer: React.FC<AIResumeAnalyzerProps> = ({ resumeData, onSuggestionApply }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [atsScore, setAtsScore] = useState(0);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Mock AI analysis function - in real app this would call your AI service
  const analyzeResume = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock analysis results based on current data
    const mockScore = Math.floor(Math.random() * 30) + 70; // 70-100 range
    const mockSuggestions = [
      {
        id: 1,
        type: 'improvement',
        field: 'summary',
        title: 'Enhance Professional Summary',
        description: 'Add quantifiable achievements to make your summary more impactful',
        suggestion: 'Consider including specific metrics like "increased team productivity by 25%" or "managed a budget of $50K"',
        priority: 'high'
      },
      {
        id: 2,
        type: 'keyword',
        field: 'skills',
        title: 'ATS Keywords Missing',
        description: 'Your resume could benefit from industry-specific keywords',
        suggestion: 'Add relevant technologies and skills mentioned in job descriptions you\'re targeting',
        priority: 'medium'
      },
      {
        id: 3,
        type: 'format',
        field: 'general',
        title: 'Format Optimization',
        description: 'Your resume structure is ATS-friendly',
        suggestion: 'Good job on using clear section headers and bullet points',
        priority: 'low'
      }
    ];
    
    setAtsScore(mockScore);
    setSuggestions(mockSuggestions);
    setIsAnalyzing(false);
  };

  useEffect(() => {
    if (resumeData && Object.keys(resumeData).length > 0) {
      analyzeResume();
    }
  }, [resumeData]);

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-600';
    if (score >= 70) return 'text-amber-600';
    return 'text-rose-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 85) return 'from-emerald-50 to-emerald-100';
    if (score >= 70) return 'from-amber-50 to-amber-100';
    return 'from-rose-50 to-rose-100';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-rose-100 text-rose-700 border-rose-200';
      case 'medium': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'low': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertCircle className="w-4 h-4" />;
      case 'medium': return <Info className="w-4 h-4" />;
      case 'low': return <CheckCircle className="w-4 h-4" />;
      default: return <Info className="w-4 h-4" />;
    }
  };

  return (
    <Card className="border-purple-200 bg-gradient-to-br from-purple-50/50 to-pink-50/30">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h3 className="font-medium text-gray-900">AI Resume Analysis</h3>
            {isAnalyzing && (
              <div className="flex items-center gap-2 text-sm text-purple-600">
                <div className="animate-spin w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full"></div>
                Analyzing...
              </div>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-purple-600 hover:text-purple-700 hover:bg-purple-50"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </Button>
        </div>

        {!isAnalyzing && atsScore > 0 && (
          <div className={`mb-4 p-4 rounded-lg bg-gradient-to-r ${getScoreBg(atsScore)}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">ATS Compatibility Score</span>
              <span className={`text-2xl font-bold ${getScoreColor(atsScore)}`}>{atsScore}/100</span>
            </div>
            <Progress value={atsScore} className="h-2" />
            <p className="text-xs text-gray-600 mt-2">
              {atsScore >= 85 ? 'Excellent! Your resume is highly ATS-friendly.' :
               atsScore >= 70 ? 'Good score! A few improvements could boost your visibility.' :
               'Your resume needs optimization for better ATS compatibility.'}
            </p>
          </div>
        )}

        {isExpanded && !isAnalyzing && suggestions.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-gray-800 mb-2">AI Suggestions</h4>
            {suggestions.map((suggestion) => (
              <div key={suggestion.id} className="p-3 border border-gray-200 rounded-lg bg-white/60">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {getPriorityIcon(suggestion.priority)}
                    <span className="text-sm font-medium text-gray-800">{suggestion.title}</span>
                  </div>
                  <Badge variant="outline" className={`text-xs ${getPriorityColor(suggestion.priority)}`}>
                    {suggestion.priority}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-2">{suggestion.description}</p>
                <p className="text-xs text-gray-500 italic">{suggestion.suggestion}</p>
                {onSuggestionApply && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-2 text-purple-600 hover:text-purple-700 hover:bg-purple-50 h-7 px-2 text-xs"
                    onClick={() => onSuggestionApply(suggestion.field, suggestion.suggestion)}
                  >
                    Apply Suggestion
                  </Button>
                )}
              </div>
            ))}
          </div>
        )}

        {!isExpanded && !isAnalyzing && suggestions.length > 0 && (
          <div className="text-center">
            <Badge variant="outline" className="text-purple-600 border-purple-200 bg-purple-50">
              {suggestions.length} suggestions available
            </Badge>
          </div>
        )}
      </div>
    </Card>
  );
};

export default AIResumeAnalyzer;
