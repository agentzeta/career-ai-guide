
import React from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Square } from 'lucide-react';

interface VideoDisplayProps {
  videoRef: React.RefObject<HTMLVideoElement>;
  isRecording: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
  onEndInterview: () => void;
}

export default function VideoDisplay({ 
  videoRef, 
  isRecording, 
  isMuted, 
  onToggleMute, 
  onEndInterview 
}: VideoDisplayProps) {
  return (
    <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden relative">
      <video
        ref={videoRef}
        autoPlay
        muted={false}
        className="w-full h-full object-cover"
      />
      
      {/* Recording Indicator */}
      {isRecording && (
        <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full text-sm">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          Recording
        </div>
      )}
      
      {/* Controls Overlay */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={onToggleMute}
          className="bg-white/90 hover:bg-white"
        >
          {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </Button>
        
        <Button
          variant="destructive"
          size="sm"
          onClick={onEndInterview}
          className="bg-red-600 hover:bg-red-700"
        >
          <Square className="w-4 h-4 mr-1" />
          End Interview
        </Button>
      </div>
    </div>
  );
}
