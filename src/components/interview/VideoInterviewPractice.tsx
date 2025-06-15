import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, CheckCircle, Brain } from 'lucide-react';
import { useScreenRecording } from '@/hooks/useScreenRecording';
import { useVideoAnalysis } from '@/hooks/useVideoAnalysis';
import ScreenRecordingDisplay from './ScreenRecordingDisplay';
import QuestionDisplay from './QuestionDisplay';
import { useToast } from '@/hooks/use-toast';

interface VideoInterviewPracticeProps {
  onBack: () => void;
}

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

const QUESTIONS = [
  "Hello! I'm your AI interviewer. Let's start with an overview - can you tell me about your professional background and what brings you here today?",
  "That's interesting. Now, can you describe a challenging technical problem you've solved recently and walk me through your approach?",
  "Great! How do you approach learning new technologies or skills when they're required for a project? Can you give me a specific example?",
  "Tell me about a time when you had to work with a difficult team member or stakeholder. How did you handle the situation?",
  "Finally, where do you see your career heading in the next few years, and how does this role align with those goals?"
];

export default function VideoInterviewPractice({ onBack }: VideoInterviewPracticeProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [interviewCompleted, setInterviewCompleted] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<AnalysisResults | null>(null);
  const { toast } = useToast();
  
  const {
    isRecording,
    recordedBlobs,
    stream,
    startScreenShare,
    initializeRecorder,
    startRecording,
    stopRecording,
    stopScreenShare,
    resetRecording,
    downloadRecording
  } = useScreenRecording();

  const {
    loading: analysisLoading,
    analyzeVideo
  } = useVideoAnalysis();

  const handleStartInterview = async () => {
    const screenStream = await startScreenShare();
    if (screenStream) {
      initializeRecorder(screenStream);
      setInterviewStarted(true);
      resetRecording();
      setAnalysisResults(null);
      setInterviewCompleted(false);
    }
  };

  const handleStartRecording = () => {
    startRecording();
  };

  const handleStopRecording = () => {
    stopRecording();
  };

  const handleRestart = () => {
    stopRecording();
    stopScreenShare();
    resetRecording();
    setInterviewStarted(false);
    setCurrentQuestion(0);
  };

  const nextQuestion = () => {
    if (isRecording) {
      stopRecording();
    }
    
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      
      // Start recording for next question after a short delay
      setTimeout(() => {
        startRecording();
      }, 2000);
    } else {
      // Interview complete
      endInterview();
    }
  };

  const endInterview = async () => {
    if (isRecording) {
      stopRecording();
    }
    
    setInterviewCompleted(true);
    
    // Wait a moment for the recording to finalize
    setTimeout(async () => {
      if (recordedBlobs.length > 0) {
        toast({
          title: "Processing Interview",
          description: "Analyzing your performance with AI...",
        });
        
        try {
          // Analyze the most recent recording (latest question)
          const latestRecording = recordedBlobs[recordedBlobs.length - 1];
          const analysis = await analyzeVideo(latestRecording);
          setAnalysisResults(analysis as AnalysisResults);
          
          toast({
            title: "Analysis Complete",
            description: "Your interview feedback is ready!",
          });
        } catch (error) {
          console.error('Analysis failed:', error);
          toast({
            title: "Analysis Error",
            description: "Failed to analyze the interview. Please try again.",
            variant: "destructive"
          });
        }
      }
    }, 1000);
  };

  const startNewInterview = () => {
    setInterviewStarted(false);
    setInterviewCompleted(false);
    setCurrentQuestion(0);
    setAnalysisResults(null);
    resetRecording();
    stopScreenShare();
  };

  if (interviewCompleted && analysisResults) {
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
            Interview Completed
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
            </div>

            {analysisLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Analyzing your interview performance...</p>
              </div>
            ) : (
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

                <div className="flex gap-4 justify-center">
                  <Button onClick={startNewInterview} className="bg-blue-600 hover:bg-blue-700">
                    Practice Again
                  </Button>
                  <Button onClick={onBack} variant="outline">
                    Back to Practice Modes
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    );
  }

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
          Screen Recording Interview
        </Badge>
      </div>

      <Card className="p-8">
        {!interviewStarted ? (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
              <Brain className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-light text-gray-900">Ready to Start Your Screen Recording Interview?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              This interview will record your screen and audio. You can control the recording with start, stop, and save features.
            </p>
            
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-medium text-blue-900 mb-2">What to expect:</h3>
              <ul className="text-sm text-blue-800 space-y-1 text-left max-w-md mx-auto">
                <li>• Screen sharing and recording</li>
                <li>• Professional interview questions</li>
                <li>• Recording controls (start/stop/save)</li>
                <li>• AI-powered performance analysis</li>
              </ul>
            </div>
            
            <Button 
              onClick={handleStartInterview}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
            >
              Start Screen Recording Interview
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <ScreenRecordingDisplay
              stream={stream}
              isRecording={isRecording}
              recordedBlobs={recordedBlobs}
              onStartRecording={handleStartRecording}
              onStopRecording={handleStopRecording}
              onDownloadRecording={downloadRecording}
              onRestart={handleRestart}
            />

            <QuestionDisplay
              currentQuestion={currentQuestion}
              questions={QUESTIONS}
              isRecording={isRecording}
              onNextQuestion={nextQuestion}
            />
          </div>
        )}
      </Card>
    </div>
  );
}
