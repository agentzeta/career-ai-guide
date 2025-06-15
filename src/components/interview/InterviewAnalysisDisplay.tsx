
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, CheckCircle, Brain } from 'lucide-react';
import InterviewQAChat from './InterviewQAChat';

interface AnalysisResults {
  analysis?: string;
  speaking_quality?: {
    clarity: number;
    pace: number;
    confidence: number;
    content_quality: number;
  };
  strengths?: string[];
  areas_for_improvement?: string[];
  recommendations?: string[];
  confidence_score?: number;
  metadata?: {
    generated_at: string;
    model_used: string;
  };
}

interface InterviewAnalysisDisplayProps {
  analysisResults: AnalysisResults | null;
  analysisLoading: boolean;
  showLatestAnalysis: boolean;
  latestAnalysis: any;
  onBack: () => void;
  onStartNewInterview: () => void;
}

export default function InterviewAnalysisDisplay({
  analysisResults,
  analysisLoading,
  showLatestAnalysis,
  latestAnalysis,
  onBack,
  onStartNewInterview
}: InterviewAnalysisDisplayProps) {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-6">
        <Button 
          variant="outline" 
          onClick={onBack}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Practice Modes
        </Button>
        
        <Badge variant="secondary" className="bg-green-100 text-green-800">
          <CheckCircle className="w-4 h-4 mr-1" />
          {showLatestAnalysis ? 'Previous Interview' : 'Interview Completed'}
        </Badge>
      </div>

      <Card className="p-8">
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-light text-gray-900 mb-2">Interview Analysis</h2>
            <p className="text-gray-600">AI-powered feedback on your performance</p>
            {showLatestAnalysis && latestAnalysis && (
              <p className="text-sm text-gray-500 mt-1">
                From {new Date(latestAnalysis.timestamp).toLocaleDateString()} at {new Date(latestAnalysis.timestamp).toLocaleTimeString()}
              </p>
            )}
          </div>

          {analysisLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Analyzing your interview performance...</p>
            </div>
          ) : analysisResults ? (
            <div className="space-y-6">
              {/* Overall Score */}
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <h3 className="text-lg font-medium text-blue-900 mb-2">Overall Confidence Score</h3>
                <div className="text-3xl font-bold text-blue-600">{analysisResults.confidence_score || 75}%</div>
              </div>

              {/* Speaking Quality Breakdown */}
              {analysisResults.speaking_quality && (
                <div className="grid md:grid-cols-2 gap-4">
                  {Object.entries(analysisResults.speaking_quality).map(([key, value]) => (
                    <div key={key} className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 capitalize mb-2">
                        {key.replace('_', ' ')}
                      </h4>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${(value as number) * 10}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{value}/10</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Detailed Analysis */}
              {analysisResults.analysis && (
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-medium text-gray-900 mb-3">Detailed Analysis</h3>
                  <p className="text-gray-700 leading-relaxed">{analysisResults.analysis}</p>
                </div>
              )}

              {/* Strengths and Areas for Improvement */}
              <div className="grid md:grid-cols-2 gap-6">
                {analysisResults.strengths && (
                  <div className="bg-green-50 rounded-lg p-6">
                    <h3 className="font-medium text-green-900 mb-3">Strengths</h3>
                    <ul className="space-y-2">
                      {analysisResults.strengths.map((strength: string, index: number) => (
                        <li key={index} className="text-green-800 text-sm flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 mt-0.5 text-green-600" />
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {analysisResults.areas_for_improvement && (
                  <div className="bg-orange-50 rounded-lg p-6">
                    <h3 className="font-medium text-orange-900 mb-3">Areas for Improvement</h3>
                    <ul className="space-y-2">
                      {analysisResults.areas_for_improvement.map((area: string, index: number) => (
                        <li key={index} className="text-orange-800 text-sm flex items-start gap-2">
                          <span className="w-4 h-4 mt-0.5 text-orange-600">•</span>
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Recommendations */}
              {analysisResults.recommendations && (
                <div className="bg-blue-50 rounded-lg p-6">
                  <h3 className="font-medium text-blue-900 mb-3">Recommendations</h3>
                  <ul className="space-y-2">
                    {analysisResults.recommendations.map((rec: string, index: number) => (
                      <li key={index} className="text-blue-800 text-sm flex items-start gap-2">
                        <span className="w-4 h-4 mt-0.5 text-blue-600">→</span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Interactive Q&A Section */}
              <InterviewQAChat analysisResults={analysisResults} />

              <div className="flex gap-4 justify-center">
                <Button onClick={onStartNewInterview} className="bg-blue-600 hover:bg-blue-700">
                  Practice Again
                </Button>
                <Button onClick={onBack} variant="outline">
                  Back to Practice Modes
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600">No analysis results available. Please try recording again.</p>
              <Button onClick={onStartNewInterview} className="mt-4">
                Start New Interview
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
