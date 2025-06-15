
import { useState, useRef, useEffect } from 'react';

export const useVideoRecording = () => {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlobs, setRecordedBlobs] = useState<Blob[]>([]);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const startVideoStream = async (): Promise<MediaStream | null> => {
    try {
      console.log('Starting video stream...');
      const videoStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720 },
        audio: true
      });
      
      setStream(videoStream);
      console.log('Video stream started successfully');
      return videoStream;
    } catch (error) {
      console.error('Error starting video stream:', error);
      return null;
    }
  };

  const initializeRecorder = (mediaStream: MediaStream) => {
    console.log('Initializing video recorder...');
    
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
        console.log('Video recording started');
        setIsRecording(true);
        chunksRef.current = [];
      };

      mediaRecorderRef.current.onerror = (event) => {
        console.error('MediaRecorder error:', event);
        setIsRecording(false);
      };

      console.log('Video recorder initialized successfully');
    } catch (error) {
      console.error('Failed to initialize video recorder:', error);
    }
  };

  const startRecording = () => {
    console.log('Starting video recording...');
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'inactive') {
      try {
        mediaRecorderRef.current.start(1000);
        console.log('Video recording started successfully');
      } catch (error) {
        console.error('Failed to start video recording:', error);
      }
    }
  };

  const stopRecording = () => {
    console.log('Stopping video recording...');
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      try {
        mediaRecorderRef.current.stop();
        console.log('Video recording stop requested');
      } catch (error) {
        console.error('Failed to stop video recording:', error);
      }
    }
  };

  const stopVideoStream = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const resetRecording = () => {
    console.log('Resetting video recording');
    setRecordedBlobs([]);
    chunksRef.current = [];
    setIsRecording(false);
  };

  const downloadRecording = (blob: Blob, filename: string = 'interview-recording') => {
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
    startVideoStream,
    initializeRecorder,
    startRecording,
    stopRecording,
    stopVideoStream,
    resetRecording,
    downloadRecording
  };
};
