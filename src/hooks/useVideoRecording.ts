
import { useState, useRef, useEffect } from 'react';

export const useVideoRecording = () => {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlobs, setRecordedBlobs] = useState<Blob[]>([]);
  const [recordingStream, setRecordingStream] = useState<MediaStream | null>(null);

  const initializeRecorder = (stream: MediaStream) => {
    setRecordingStream(stream);
    
    const options = { mimeType: 'video/webm;codecs=vp9' };
    if (!MediaRecorder.isTypeSupported(options.mimeType)) {
      options.mimeType = 'video/webm';
    }
    
    mediaRecorderRef.current = new MediaRecorder(stream, options);
    
    mediaRecorderRef.current.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunksRef.current.push(event.data);
      }
    };
    
    mediaRecorderRef.current.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      setRecordedBlobs(prev => [...prev, blob]);
      chunksRef.current = [];
      setIsRecording(false);
    };

    mediaRecorderRef.current.onstart = () => {
      setIsRecording(true);
      chunksRef.current = [];
    };
  };

  const startRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'inactive') {
      mediaRecorderRef.current.start(1000); // Record in 1-second chunks
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
  };

  const resetRecording = () => {
    setRecordedBlobs([]);
    chunksRef.current = [];
  };

  return {
    isRecording,
    recordedBlobs,
    initializeRecorder,
    startRecording,
    stopRecording,
    resetRecording
  };
};
