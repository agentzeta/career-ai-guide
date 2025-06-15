
import { useState, useRef } from 'react';

export const useScreenRecording = () => {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlobs, setRecordedBlobs] = useState<Blob[]>([]);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const startScreenShare = async (): Promise<MediaStream | null> => {
    try {
      console.log('Starting screen share...');
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: { width: 1280, height: 720 },
        audio: true
      });
      
      setStream(screenStream);
      console.log('Screen share started successfully');
      return screenStream;
    } catch (error) {
      console.error('Error starting screen share:', error);
      return null;
    }
  };

  const initializeRecorder = (mediaStream: MediaStream) => {
    console.log('Initializing screen recorder...');
    
    const options = { mimeType: 'video/webm;codecs=vp9' };
    if (!MediaRecorder.isTypeSupported(options.mimeType)) {
      options.mimeType = 'video/webm';
      if (!MediaRecorder.isTypeSupported(options.mimeType)) {
        options.mimeType = 'video/mp4';
      }
    }
    
    console.log('Using MIME type:', options.mimeType);
    
    try {
      mediaRecorderRef.current = new MediaRecorder(mediaStream, options);
      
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
        console.log('Screen recording started');
        setIsRecording(true);
        chunksRef.current = [];
      };

      mediaRecorderRef.current.onerror = (event) => {
        console.error('MediaRecorder error:', event);
        setIsRecording(false);
      };

      console.log('Screen recorder initialized successfully');
    } catch (error) {
      console.error('Failed to initialize screen recorder:', error);
    }
  };

  const startRecording = () => {
    console.log('Starting screen recording...');
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'inactive') {
      try {
        mediaRecorderRef.current.start(1000);
        console.log('Screen recording started successfully');
      } catch (error) {
        console.error('Failed to start screen recording:', error);
      }
    }
  };

  const stopRecording = () => {
    console.log('Stopping screen recording...');
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      try {
        mediaRecorderRef.current.stop();
        console.log('Screen recording stop requested');
      } catch (error) {
        console.error('Failed to stop screen recording:', error);
      }
    }
  };

  const stopScreenShare = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const resetRecording = () => {
    console.log('Resetting screen recording');
    setRecordedBlobs([]);
    chunksRef.current = [];
    setIsRecording(false);
  };

  const downloadRecording = (blob: Blob, filename: string = 'screen-recording') => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}-${Date.now()}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return {
    isRecording,
    recordedBlobs,
    stream,
    startScreenShare,
    initializeRecorder,
    startRecording,
    stopRecording,
    stopScreenShare,
    resetRecording,
    downloadRecording
  };
};
