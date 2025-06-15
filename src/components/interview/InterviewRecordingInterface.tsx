
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';
import VideoRecordingDisplay from './VideoRecordingDisplay';
import QuestionDisplay from './QuestionDisplay';

interface InterviewRecordingInterfaceProps {
  onBack: () => void;
  stream: MediaStream | null;
  isRecording: boolean;
  recordedBlobs: Blob[];
  currentQuestion: number;
  questions: string[];
  onStartRecording: () => void;
  onStopRecording: () => void;
  onSaveRecording: (blob: Blob) => void;
  onRestart: () => void;
  onNextQuestion: () => void;
}

export default function InterviewRecordingInterface({
  onBack,
  stream,
  isRecording,
  recordedBlobs,
  currentQuestion,
  questions,
  onStartRecording,
  onStopRecording,
  onSaveRecording,
  onRestart,
  onNextQuestion
}: InterviewRecordingInterfaceProps) {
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
          Video Interview
        </Badge>
      </div>

      <Card className="p-8">
        <div className="space-y-6">
          <VideoRecordingDisplay
            stream={stream}
            isRecording={isRecording}
            recordedBlobs={recordedBlobs}
            onStartRecording={onStartRecording}
            onStopRecording={onStopRecording}
            onSaveRecording={onSaveRecording}
            onRestart={onRestart}
          />

          <QuestionDisplay
            currentQuestion={currentQuestion}
            questions={questions}
            isRecording={isRecording}
            onNextQuestion={onNextQuestion}
          />
        </div>
      </Card>
    </div>
  );
}
