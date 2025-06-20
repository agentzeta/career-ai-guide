
import React, { useState, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, Square, Play, Download, RotateCcw } from 'lucide-react';

const VideoIntroRecorder: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecording, setHasRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 1280, height: 720 }, 
        audio: true 
      });
      
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      const chunks: BlobPart[] = [];
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        setRecordedBlob(blob);
        setHasRecording(true);
        
        if (videoRef.current) {
          videoRef.current.srcObject = null;
          videoRef.current.src = URL.createObjectURL(blob);
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    }
  };

  const playRecording = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const downloadRecording = () => {
    if (recordedBlob) {
      const url = URL.createObjectURL(recordedBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `video-intro-${Date.now()}.webm`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const resetRecording = () => {
    setHasRecording(false);
    setRecordedBlob(null);
    setIsRecording(false);
    if (videoRef.current) {
      videoRef.current.srcObject = null;
      videoRef.current.src = '';
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center mb-6">
        <Video className="w-6 h-6 text-blue-600 mr-2" />
        <h2 className="text-xl font-semibold">1-Minute Video Introduction</h2>
      </div>

      <div className="space-y-6">
        <div className="bg-gray-100 rounded-lg aspect-video flex items-center justify-center overflow-hidden">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            autoPlay
            muted={isRecording}
            controls={hasRecording}
          />
        </div>

        <div className="text-center space-y-4">
          {!isRecording && !hasRecording && (
            <div>
              <p className="text-gray-600 mb-4">
                Record a 1-minute video introduction to showcase your personality and communication skills
              </p>
              <Button onClick={startRecording} className="bg-red-500 hover:bg-red-600">
                <Video className="w-4 h-4 mr-2" />
                Start Recording
              </Button>
            </div>
          )}

          {isRecording && (
            <div>
              <p className="text-red-600 mb-4 font-medium">Recording in progress...</p>
              <Button onClick={stopRecording} variant="outline">
                <Square className="w-4 h-4 mr-2" />
                Stop Recording
              </Button>
            </div>
          )}

          {hasRecording && (
            <div className="flex justify-center space-x-4">
              <Button onClick={playRecording} variant="outline">
                <Play className="w-4 h-4 mr-2" />
                Play
              </Button>
              <Button onClick={downloadRecording}>
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button onClick={resetRecording} variant="outline">
                <RotateCcw className="w-4 h-4 mr-2" />
                Record Again
              </Button>
            </div>
          )}
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="font-medium mb-2">Tips for a great video introduction:</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Speak clearly and maintain eye contact with the camera</li>
            <li>• Keep it concise - aim for 45-60 seconds</li>
            <li>• Mention your background and career interests</li>
            <li>• Show enthusiasm and personality</li>
            <li>• Ensure good lighting and audio quality</li>
          </ul>
        </div>
      </div>
    </Card>
  );
};

export default VideoIntroRecorder;
