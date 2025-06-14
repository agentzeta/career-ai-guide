
import React, { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Pause, RotateCcw, Volume2, VolumeX, ArrowLeft } from "lucide-react";

interface VideoInterviewDemoProps {
  onBack?: () => void;
}

export default function VideoInterviewDemo({ onBack }: VideoInterviewDemoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(60); // 1 minute demo
  const [isMuted, setIsMuted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  
  const questions = [
    "Hello! I'm your AI interviewer. Let's start with an overview - can you tell me about your professional background?",
    "That's interesting. Now, can you describe a challenging technical problem you've solved recently?",
    "Great! How do you approach learning new technologies or skills when they're required for a project?",
    "Finally, where do you see your career heading in the next few years?"
  ];

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false);
            return duration;
          }
          
          // Change question every 15 seconds
          const newQuestionIndex = Math.floor(prev / 15);
          if (newQuestionIndex !== currentQuestion && newQuestionIndex < questions.length) {
            setCurrentQuestion(newQuestionIndex);
          }
          
          return prev + 1;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, currentQuestion, duration]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    setCurrentQuestion(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = (currentTime / duration) * 100;

  return (
    <div className="min-h-screen bg-white">
      <main className="pt-8 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          {onBack && (
            <Button 
              variant="ghost" 
              onClick={onBack}
              className="mb-4 text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Interview Options
            </Button>
          )}
          
          <Card className="border-0 shadow-sm bg-white p-6">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-medium text-gray-900">AI Video Interview Demo</h3>
                <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
                  Powered by Anam.ai
                </Badge>
              </div>
              <p className="text-gray-600 text-sm">
                Experience our AI-powered video interview with a realistic avatar
              </p>
            </div>

            {/* Video Container */}
            <div className="aspect-video bg-gradient-to-br from-blue-900 to-purple-900 rounded-lg mb-4 relative overflow-hidden">
              {/* Avatar Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  {/* Avatar Circle */}
                  <div className={`w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center transition-all duration-1000 ${
                    isPlaying ? 'scale-110 shadow-2xl' : 'scale-100'
                  }`}>
                    <div className="w-28 h-28 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-4xl">👨‍💼</div>
                    </div>
                  </div>
                  
                  {/* Speaking Animation */}
                  {isPlaying && (
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Play State Overlay */}
              {!isPlaying && currentTime === 0 && (
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Play size={48} className="mx-auto mb-2 opacity-80" />
                    <p className="text-sm">Click play to start the demo</p>
                  </div>
                </div>
              )}

              {/* Current Question Display */}
              {isPlaying && (
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-black/70 backdrop-blur-sm rounded-lg p-3 text-white">
                    <p className="text-sm font-medium mb-1">AI Interviewer is asking:</p>
                    <p className="text-sm leading-relaxed">{questions[currentQuestion]}</p>
                  </div>
                </div>
              )}

              {/* Progress Bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
                <div 
                  className="h-full bg-emerald-400 transition-all duration-1000"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  onClick={handlePlayPause}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2"
                >
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </Button>
                
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="border-gray-300 px-4 py-2"
                >
                  <RotateCcw size={16} />
                </Button>

                <Button
                  onClick={() => setIsMuted(!isMuted)}
                  variant="outline"
                  className="border-gray-300 px-3 py-2"
                >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </Button>
              </div>

              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span>{formatTime(currentTime)} / {formatTime(duration)}</span>
                <span>Question {currentQuestion + 1} of {questions.length}</span>
              </div>
            </div>

            {/* Demo Info */}
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800">
                <strong>Demo Features:</strong> This preview shows how our AI avatar conducts interviews with natural conversation flow, 
                realistic expressions, and adaptive questioning based on your responses.
              </p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
