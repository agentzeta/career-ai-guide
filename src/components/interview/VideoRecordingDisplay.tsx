
import React from 'react';
import { Button } from '@/components/ui/button';
import { Play, Square, Download, RotateCcw, Video } from 'lucide-react';

interface VideoRecordingDisplayProps {
  stream: MediaStream | null;
  isRecording: boolean;
  recordedBlobs: Blob[];
  onStartRecording: () => void;
  onStopRecording: () => void;
  onDownloadRecording: (blob: Blob) => void;
  onRestart: () => void;
}

export default function VideoRecordingDisplay({
  stream,
  isRecording,
  recordedBlobs,
  onStartRecording,
  onStopRecording,
  onDownloadRecording,
  onRestart
}: VideoRecordingDisplayProps) {
  return (
    <div className="bg-gray-900 rounded-lg p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium">Video Interview Recording</h3>
        
        {/* Recording Indicator */}
        {isRecording && (
          <div className="flex items-center gap-2 bg-red-600 px-3 py-1 rounded-full text-sm">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            Recording
          </div>
        )}
      </div>

      {/* Video Preview */}
      {stream && (
        <div className="aspect-video bg-black rounded-lg mb-4 overflow-hidden">
          <video
            autoPlay
            muted
            className="w-full h-full object-cover"
            ref={(video) => {
              if (video && stream) {
                video.srcObject = stream;
              }
            }}
          />
        </div>
      )}

      {/* No Stream State */}
      {!stream && (
        <div className="aspect-video bg-gray-800 rounded-lg mb-4 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Video className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-400">Start your camera to begin recording</p>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex gap-3 justify-center">
        {!isRecording ? (
          <Button
            onClick={onStartRecording}
            disabled={!stream}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Play className="w-4 h-4 mr-1" />
            Start Recording
          </Button>
        ) : (
          <Button
            onClick={onStopRecording}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            <Square className="w-4 h-4 mr-1" />
            Stop Recording
          </Button>
        )}
        
        <Button
          onClick={onRestart}
          variant="outline"
          className="border-gray-600 text-gray-300 hover:bg-gray-800"
        >
          <RotateCcw className="w-4 h-4 mr-1" />
          Restart
        </Button>
      </div>

      {/* Recorded Videos */}
      {recordedBlobs.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-700">
          <h4 className="text-sm font-medium mb-3">Recorded Videos</h4>
          <div className="space-y-2">
            {recordedBlobs.map((blob, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-800 p-3 rounded">
                <span className="text-sm">Recording {index + 1} ({(blob.size / 1024 / 1024).toFixed(2)} MB)</span>
                <Button
                  onClick={() => onDownloadRecording(blob)}
                  size="sm"
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
