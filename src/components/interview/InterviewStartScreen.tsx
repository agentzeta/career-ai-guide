
import React from 'react';
import { Button } from '@/components/ui/button';
import { Video, AlertCircle } from 'lucide-react';

interface InterviewStartScreenProps {
  error: string | null;
  onStartInterview: () => void;
}

export default function InterviewStartScreen({ error, onStartInterview }: InterviewStartScreenProps) {
  return (
    <div className="text-center space-y-6">
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      <Video className="w-16 h-16 text-blue-600 mx-auto" />
      <h2 className="text-2xl font-light text-gray-900">Ready to Start Your Interview?</h2>
      <p className="text-gray-600 max-w-2xl mx-auto">
        This will be a live video interview where an AI interviewer will ask you questions. 
        Your responses will be recorded for analysis and feedback.
      </p>
      
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <h3 className="font-medium text-blue-900 mb-2">Before you start:</h3>
        <ul className="text-sm text-blue-800 space-y-1 text-left max-w-md mx-auto">
          <li>• Ensure good lighting on your face</li>
          <li>• Check your microphone and camera</li>
          <li>• Find a quiet environment</li>
          <li>• Have your resume handy if needed</li>
        </ul>
      </div>
      
      <Button 
        onClick={onStartInterview}
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
      >
        <Video className="w-4 h-4 mr-2" />
        Start Interview
      </Button>
    </div>
  );
}
