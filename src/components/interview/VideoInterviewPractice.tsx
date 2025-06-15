
import React, { useState } from 'react';
import { useVideoRecording } from '@/hooks/useVideoRecording';
import { useVideoAnalysis } from '@/hooks/useVideoAnalysis';
import { useInterviewHistory } from '@/hooks/useInterviewHistory';
import VideoInterviewStartScreen from './VideoInterviewStartScreen';
import InterviewRecordingInterface from './InterviewRecordingInterface';
import InterviewAnalysisDisplay from './InterviewAnalysisDisplay';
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
  const [showLatestAnalysis, setShowLatestAnalysis] = useState(false);
  const { toast } = useToast();
  
  const {
    isRecording,
    recordedBlobs,
    stream,
    startVideoStream,
    initializeRecorder,
    startRecording,
    stopRecording,
    stopVideoStream,
    resetRecording
  } = useVideoRecording();

  const {
    loading: analysisLoading,
    analyzeVideo
  } = useVideoAnalysis();

  const { latestAnalysis, saveAnalysis } = useInterviewHistory();

  const handleStartInterview = async () => {
    const videoStream = await startVideoStream();
    if (videoStream) {
      initializeRecorder(videoStream);
      setInterviewStarted(true);
      resetRecording();
      setAnalysisResults(null);
      setInterviewCompleted(false);
      setShowLatestAnalysis(false);
    }
  };

  const handleStartRecording = () => {
    startRecording();
  };

  const handleStopRecording = () => {
    stopRecording();
  };

  const handleSaveRecording = async (blob: Blob) => {
    setInterviewCompleted(true);
    
    toast({
      title: "Processing Interview",
      description: "Analyzing your performance with AI...",
    });
    
    try {
      const analysis = await analyzeVideo(blob);
      setAnalysisResults(analysis as AnalysisResults);
      
      // Save to history
      saveAnalysis(analysis, 'video');
      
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
  };

  const handleRestart = () => {
    stopRecording();
    resetRecording();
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
      // Interview complete - stop recording but don't auto-analyze
      if (isRecording) {
        stopRecording();
      }
    }
  };

  const startNewInterview = () => {
    setInterviewStarted(false);
    setInterviewCompleted(false);
    setCurrentQuestion(0);
    setAnalysisResults(null);
    setShowLatestAnalysis(false);
    resetRecording();
    stopVideoStream();
  };

  const viewLatestAnalysis = () => {
    if (latestAnalysis && latestAnalysis.type === 'video') {
      setAnalysisResults(latestAnalysis);
      setInterviewCompleted(true);
      setShowLatestAnalysis(true);
    }
  };

  if (interviewCompleted) {
    return (
      <InterviewAnalysisDisplay
        analysisResults={analysisResults}
        analysisLoading={analysisLoading}
        showLatestAnalysis={showLatestAnalysis}
        latestAnalysis={latestAnalysis}
        onBack={onBack}
        onStartNewInterview={startNewInterview}
      />
    );
  }

  if (!interviewStarted) {
    return (
      <VideoInterviewStartScreen
        onBack={onBack}
        onStartInterview={handleStartInterview}
        onViewLatestAnalysis={viewLatestAnalysis}
        hasLatestAnalysis={latestAnalysis?.type === 'video'}
      />
    );
  }

  return (
    <InterviewRecordingInterface
      onBack={onBack}
      stream={stream}
      isRecording={isRecording}
      recordedBlobs={recordedBlobs}
      currentQuestion={currentQuestion}
      questions={QUESTIONS}
      onStartRecording={handleStartRecording}
      onStopRecording={handleStopRecording}
      onSaveRecording={handleSaveRecording}
      onRestart={handleRestart}
      onNextQuestion={nextQuestion}
    />
  );
}
