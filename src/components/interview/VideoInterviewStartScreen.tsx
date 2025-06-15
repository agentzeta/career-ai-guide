
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Video, History } from 'lucide-react';

interface VideoInterviewStartScreenProps {
  onBack: () => void;
  onStartInterview: () => void;
  onViewLatestAnalysis: () => void;
  hasLatestAnalysis: boolean;
}

export default function VideoInterviewStartScreen({
  onBack,
  onStartInterview,
  onViewLatestAnalysis,
  hasLatestAnalysis
}: VideoInterviewStartScreenProps) {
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

        {/* Latest Analysis Button */}
        {hasLatestAnalysis && (
          <Button 
            variant="outline"
            onClick={onViewLatestAnalysis}
            className="flex items-center gap-2 ml-auto"
          >
            <History className="w-4 h-4" />
            View Latest Analysis
          </Button>
        )}
      </div>

      <Card className="p-8">
        <div className="text-center space-y-6">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
            <Video className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-light text-gray-900">Ready to Start Your Video Interview?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            This interview will use your camera and microphone to record your responses. You can control the recording with start, stop, and save features.
          </p>
          
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="font-medium text-blue-900 mb-2">What to expect:</h3>
            <ul className="text-sm text-blue-800 space-y-1 text-left max-w-md mx-auto">
              <li>• Camera and audio recording</li>
              <li>• Professional interview questions</li>
              <li>• Recording controls (start/stop/save)</li>
              <li>• AI-powered performance analysis</li>
            </ul>
          </div>
          
          <Button 
            onClick={onStartInterview}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
          >
            Start Video Interview
          </Button>
        </div>
      </Card>
    </div>
  );
}
