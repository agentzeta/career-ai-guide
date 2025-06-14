
import React, { useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AssessmentVideoInterviewProps {
  onComplete?: (responses: any) => void;
}

export default function AssessmentVideoInterview({ onComplete }: AssessmentVideoInterviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [recording, setRecording] = useState(false);
  const [hasStream, setHasStream] = useState(false);
  const [questionCount, setQuestionCount] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState("Tell me about your professional background and current role.");

  const questions = [
    "Tell me about your professional background and current role.",
    "Describe a challenging technical problem you've solved recently.",
    "How do you stay updated with industry trends and technologies?",
    "What leadership or collaboration experiences have shaped you?",
    "Where do you see your career heading in the next few years?"
  ];

  async function handleStartVideo() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
      setHasStream(true);
      setRecording(true);
    } catch {
      alert("Failed to access camera/microphone.");
    }
  }

  function handleNextQuestion() {
    if (questionCount < questions.length - 1) {
      setQuestionCount(prev => prev + 1);
      setCurrentQuestion(questions[questionCount + 1]);
    } else {
      // Complete the assessment
      if (onComplete) {
        onComplete({ 
          mode: 'video',
          questionsAnswered: questions.slice(0, questionCount + 1),
          totalQuestions: questions.length
        });
      }
      handleStopVideo();
    }
  }

  function handleStopVideo() {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((track) => track.stop());
      videoRef.current.srcObject = null;
      setHasStream(false);
      setRecording(false);
    }
  }

  return (
    <Card className="max-w-2xl mx-auto p-6 border border-gray-200 shadow-sm">
      <div className="aspect-video w-full bg-gray-900 rounded-lg flex items-center justify-center mb-6">
        <video
          ref={videoRef}
          autoPlay
          muted
          className="w-full h-full rounded-lg"
          style={{ maxHeight: 320 }}
        />
        {!hasStream && (
          <div className="absolute text-white text-center">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="font-light">Camera will appear here</p>
          </div>
        )}
      </div>

      {hasStream && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-medium text-gray-900 mb-2">Question {questionCount + 1} of {questions.length}</h3>
          <p className="text-gray-700 font-light">{currentQuestion}</p>
        </div>
      )}

      <div className="flex gap-3 justify-center">
        {!hasStream ? (
          <Button onClick={handleStartVideo} className="bg-black text-white hover:bg-gray-800">
            Start Video Interview
          </Button>
        ) : (
          <>
            <Button 
              variant="outline" 
              onClick={handleStopVideo}
              className="border-gray-300"
            >
              Stop Interview
            </Button>
            <Button 
              onClick={handleNextQuestion}
              className="bg-black text-white hover:bg-gray-800"
            >
              {questionCount < questions.length - 1 ? 'Next Question' : 'Complete Assessment'}
            </Button>
          </>
        )}
      </div>

      {hasStream && (
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 font-light">
            Take your time to answer thoughtfully. Click "Next Question" when ready to continue.
          </p>
        </div>
      )}
    </Card>
  );
}
