
import React, { useState, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText } from "lucide-react";

const ResumeBuilder = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-2xl mx-auto px-4 pt-24 pb-10">
        <Card className="p-8 flex flex-col items-center gap-6">
          <div className="flex items-center gap-2 text-2xl font-bold">
            <FileText size={32} className="text-openai-purple" />
            Resume Builder
          </div>
          <Badge className="bg-openai-purple/10 text-openai-purple">Upload PDF Resume</Badge>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="hidden"
          />
          <Button
            className="mt-2"
            onClick={() => fileInputRef.current?.click()}
          >
            {selectedFile ? "Change File" : "Upload PDF"}
          </Button>

          {selectedFile && (
            <div className="w-full flex flex-col items-center mt-4">
              <span className="mb-2 font-medium">{selectedFile.name}</span>
              <div className="w-full h-96 border rounded bg-white shadow-inner">
                {previewUrl ? (
                  <iframe
                    src={previewUrl}
                    title="Resume Preview"
                    className="w-full h-full rounded"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-muted-foreground">
                    Unable to preview.
                  </div>
                )}
              </div>
            </div>
          )}
        </Card>
      </main>
    </div>
  );
};

export default ResumeBuilder;
