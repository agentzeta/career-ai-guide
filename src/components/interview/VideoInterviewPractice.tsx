
import React, { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Video, Mic, MicOff, Square, ArrowLeft, AlertCircle } from 'lucide-react';
import { useVideoAnalysis } from '@/hooks/useVideoAnalysis';

interface VideoInterviewPracticeProps {
  onBack: () => void;
}

export default function VideoInterviewPractice({ onBack }: VideoInterviewPracticeProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  
  const [isRecording, setIsRecording] = useState(false);
  const [hasStream, setHasStream] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [recordedBlobs, setRecordedBlobs] = useState<Blob[]>([]);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { analyzeVideo, loading: analyzing } = useVideoAnalysis();

  const questions = [
    "Hello! I'm your AI interviewer. Let's start with an overview - can you tell me about your professional background and what brings you here today?",
    "That's interesting. Now, can you describe a challenging technical problem you've solved recently and walk me through your approach?",
    "Great! How do you approach learning new technologies or skills when they're required for a project? Can you give me a specific example?",
    "Tell me about a time when you had to work with a difficult team member or stakeholder. How did you handle the situation?",
    "Finally, where do you see your career heading in the next few years, and how does this role align with those goals?"
  ];

  useEffect(() => {
    return () => {
      if (hasStream && videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, [hasStream]);

  // Auto-start recording for first question
  useEffect(() => {
    if (interviewStarted && !isRecording && currentQuestion === 0) {
      const timer = setTimeout(() => {
        startRecording();
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, [interviewStarted, isRecording, currentQuestion]);

  const startVideoStream = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 1280, height: 720 }, 
        audio: true 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      
      setHasStream(true);
      setInterviewStarted(true);
      
      // Initialize MediaRecorder
      mediaRecorderRef.current = new MediaRecorder(stream, {
        mimeType: 'video/webm'
      });
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };
      
      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        setRecordedBlobs(prev => [...prev, blob]);
        chunksRef.current = [];
      };
      
    } catch (err) {
      setError('Failed to access camera and microphone. Please ensure you have granted permissions.');
      console.error('Error accessing media devices:', err);
    }
  };

  const startRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'inactive') {
      mediaRecorderRef.current.start();
      setIsRecording(true);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const nextQuestion = () => {
    stopRecording();
    
    if (currentQuestion < questions.length - 1) {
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
    
    if (hasStream && videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    
    setHasStream(false);
    setInterviewStarted(false);
    setCurrentQuestion(0);
    
    // Here you could analyze the recorded videos or show results
    console.log('Interview completed. Recorded segments:', recordedBlobs.length);
  };

  const toggleMute = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      const audioTrack = stream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsMuted(!audioTrack.enabled);
      }
    }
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
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {!interviewStarted ? (
          <div className="text-center space-y-6">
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
              onClick={startVideoStream}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
            >
              <Video className="w-4 h-4 mr-2" />
              Start Interview
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Video Display */}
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
                  onClick={toggleMute}
                  className="bg-white/90 hover:bg-white"
                >
                  {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </Button>
                
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={endInterview}
                  className="bg-red-600 hover:bg-red-700"
                >
                  <Square className="w-4 h-4 mr-1" />
                  End Interview
                </Button>
              </div>
            </div>

            {/* Current Question */}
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
                    onClick={nextQuestion}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    {currentQuestion < questions.length - 1 ? 'Next Question' : 'Complete Interview'}
                  </Button>
                )}
              </div>
            </Card>
          </div>
        )}
      </Card>
    </div>
  );
}
