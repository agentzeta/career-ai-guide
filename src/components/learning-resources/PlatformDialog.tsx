
import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, Maximize2, Minimize2 } from "lucide-react";

interface PlatformDialogProps {
  embeddedPlatform: {name: string, url: string} | null;
  isMaximized: boolean;
  onClose: () => void;
  onToggleMaximize: () => void;
  onOpenInNewTab: (url: string) => void;
}

export default function PlatformDialog({ 
  embeddedPlatform, 
  isMaximized, 
  onClose, 
  onToggleMaximize, 
  onOpenInNewTab 
}: PlatformDialogProps) {
  if (!embeddedPlatform) return null;

  return (
    <Dialog open={!!embeddedPlatform} onOpenChange={onClose}>
      <DialogContent 
        className={`p-0 border-0 ${isMaximized ? 'max-w-[95vw] w-[95vw] h-[95vh]' : 'max-w-4xl w-full h-[80vh]'}`}
      >
        <DialogHeader className="p-4 border-b bg-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-semibold">
              {embeddedPlatform.name}
            </DialogTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onOpenInNewTab(embeddedPlatform.url)}
                className="h-8 px-3 text-sm"
              >
                Open in New Tab
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleMaximize}
                className="h-8 w-8 p-0"
              >
                {isMaximized ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>
        <div className="w-full h-full">
          <iframe
            src={embeddedPlatform.url}
            className="w-full h-full border-0"
            title={embeddedPlatform.name}
            onError={() => {
              // Fallback if iframe fails to load
              console.log('iframe failed to load, showing fallback');
            }}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
