
import { useState, useRef, useEffect } from 'react';

export const useVideoRecording = () => {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlobs, setRecordedBlobs] = useState<Blob[]>([]);
  const [recordingStream, setRecordingStream] = useState<MediaStream | null>(null);

  const initializeRecorder = (stream: MediaStream) => {
    console.log('Initializing recorder with stream:', stream);
    setRecordingStream(stream);
    
    const options = { mimeType: 'video/webm;codecs=vp9' };
    if (!MediaRecorder.isTypeSupported(options.mimeType)) {
      options.mimeType = 'video/webm';
      if (!MediaRecorder.isTypeSupported(options.mimeType)) {
        options.mimeType = 'video/mp4';
      }
    }
    
    console.log('Using MIME type:', options.mimeType);
    
    try {
      mediaRecorderRef.current = new MediaRecorder(stream, options);
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        console.log('Data available:', event.data.size, 'bytes');
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };
      
      mediaRecorderRef.current.onstop = () => {
        console.log('Recording stopped, creating blob from', chunksRef.current.length, 'chunks');
        const blob = new Blob(chunksRef.current, { type: options.mimeType });
        console.log('Created blob:', blob.size, 'bytes');
        setRecordedBlobs(prev => [...prev, blob]);
        chunksRef.current = [];
        setIsRecording(false);
      };

      mediaRecorderRef.current.onstart = () => {
        console.log('Recording started');
        setIsRecording(true);
        chunksRef.current = [];
      };

      mediaRecorderRef.current.onerror = (event) => {
        console.error('MediaRecorder error:', event);
        setIsRecording(false);
      };

      console.log('MediaRecorder initialized successfully');
    } catch (error) {
      console.error('Failed to initialize MediaRecorder:', error);
    }
  };

  const startRecording = () => {
    console.log('Starting recording...');
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'inactive') {
      try {
        mediaRecorderRef.current.start(1000); // Record in 1-second chunks
        console.log('Recording started successfully');
      } catch (error) {
        console.error('Failed to start recording:', error);
      }
    } else {
      console.warn('Cannot start recording - MediaRecorder not ready or already recording');
    }
  };

  const stopRecording = () => {
    console.log('Stopping recording...');
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      try {
        mediaRecorderRef.current.stop();
        console.log('Recording stop requested');
      } catch (error) {
        console.error('Failed to stop recording:', error);
      }
    } else {
      console.warn('Cannot stop recording - not currently recording');
    }
  };

  const resetRecording = () => {
    console.log('Resetting recording');
    setRecordedBlobs([]);
    chunksRef.current = [];
    setIsRecording(false);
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
