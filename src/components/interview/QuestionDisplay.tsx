
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface QuestionDisplayProps {
  currentQuestion: number;
  questions: string[];
  isRecording: boolean;
  onNextQuestion: () => void;
}

export default function QuestionDisplay({ 
  currentQuestion, 
  questions, 
  isRecording, 
  onNextQuestion 
}: QuestionDisplayProps) {
  return (
    <Card className="p-6 bg-blue-50 border-blue-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900">
          Question {currentQuestion + 1} of {questions.length}
        </h3>
        <Badge variant="outline">
          {isRecording ? 'Your turn to speak' : 'Preparing...'}
        </Badge>
      </div>
      
      <p className="text-gray-700 leading-relaxed mb-4">
        {questions[currentQuestion]}
      </p>
      
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          {isRecording ? 'Take your time to answer thoughtfully.' : 'Get ready for the next question...'}
        </p>
        
        {isRecording && (
          <Button 
            onClick={onNextQuestion}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            {currentQuestion < questions.length - 1 ? 'Next Question' : 'Complete Interview'}
          </Button>
        )}
      </div>
    </Card>
  );
}
