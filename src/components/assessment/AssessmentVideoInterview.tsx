
import React, { useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

/* This is a UI placeholder for the browser video interview - where 
   the real implementation would connect to a voice agent. */
export default function AssessmentVideoInterview() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [recording, setRecording] = useState(false);
  const [hasStream, setHasStream] = useState(false);

  // Demo only (uses getUserMedia, but not actual recording/voice pipeline)
  async function handleStartVideo() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
      setHasStream(true);
    } catch {
      alert("Failed to access camera/microphone.");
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
    <Card className="max-w-lg mx-auto p-4 flex flex-col items-center space-y-4">
      <div className="aspect-video w-full bg-black/40 rounded-lg flex items-center justify-center mb-2">
        <video
          ref={videoRef}
          autoPlay
          className="w-full h-full rounded"
          style={{ maxHeight: 240, background: "#151616" }}
        />
      </div>
      <div className="flex gap-2">
        {!hasStream ? (
          <Button onClick={handleStartVideo} className="bg-openai-purple">Start Interview</Button>
        ) : (
          <Button variant="destructive" onClick={handleStopVideo}>
            Stop
          </Button>
        )}
      </div>
      {hasStream && (
        <div className="mt-4 text-muted-foreground text-center">
          <b>Interview Voice Agent</b> will soon ask you questions based on verbal prompts.<br />
          <span className="text-sm">This is a preview; real AI/voice assessment integration coming soon.</span>
        </div>
      )}
    </Card>
  );
}
