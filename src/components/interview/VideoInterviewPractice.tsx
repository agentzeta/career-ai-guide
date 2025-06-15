
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';
import { useVideoStream } from '@/hooks/useVideoStream';
import { useVideoRecording } from '@/hooks/useVideoRecording';
import VideoDisplay from './VideoDisplay';
import QuestionDisplay from './QuestionDisplay';
import InterviewStartScreen from './InterviewStartScreen';

interface VideoInterviewPracticeProps {
  onBack: () => void;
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
  
  const {
    videoRef,
    hasStream,
    isMuted,
    error,
    startVideoStream,
    stopVideoStream,
    toggleMute
  } = useVideoStream();

  const {
    isRecording,
    recordedBlobs,
    initializeRecorder,
    startRecording,
    stopRecording
  } = useVideoRecording();

  // Auto-start recording for first question
  useEffect(() => {
    if (interviewStarted && !isRecording && currentQuestion === 0) {
      const timer = setTimeout(() => {
        startRecording();
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, [interviewStarted, isRecording, currentQuestion]);

  const handleStartInterview = async () => {
    const stream = await startVideoStream();
    if (stream) {
      initializeRecorder(stream);
      setInterviewStarted(true);
    }
  };

  const nextQuestion = () => {
    stopRecording();
    
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      
      // Wait a moment then start recording for next question
      setTimeout(() => {
        startRecording();
      }, 2000);
    } else {
      // Interview complete
      endInterview();
    }
  };

  const endInterview = () => {
    stopRecording();
    stopVideoStream();
    setInterviewStarted(false);
    setCurrentQuestion(0);
    
    // Here you could analyze the recorded videos or show results
    console.log('Interview completed. Recorded segments:', recordedBlobs.length);
  };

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
          Live Video Interview
        </Badge>
      </div>

      <Card className="p-8">
        {!interviewStarted ? (
          <InterviewStartScreen 
            error={error}
            onStartInterview={handleStartInterview}
          />
        ) : (
          <div className="space-y-6">
            <VideoDisplay
              videoRef={videoRef}
              isRecording={isRecording}
              isMuted={isMuted}
              onToggleMute={toggleMute}
              onEndInterview={endInterview}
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
