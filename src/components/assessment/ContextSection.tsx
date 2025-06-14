
import React from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare } from "lucide-react";

interface ContextSectionProps {
  chatInput: string;
  onChatInputChange: (value: string) => void;
}

export default function ContextSection({ chatInput, onChatInputChange }: ContextSectionProps) {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
      <div className="flex items-center mb-3">
        <MessageSquare className="w-5 h-5 text-blue-600 mr-2" />
        <Label className="text-base font-medium text-gray-900">
          Tell us more about your situation (Optional)
        </Label>
      </div>
      <p className="text-sm text-gray-600 mb-4">
        Describe your current role, industry, specific challenges, or anything else that would help us create a more personalized assessment.
      </p>
      <Textarea
        placeholder="e.g., I'm a software engineer looking to transition into product management, or I'm an entrepreneur in the fintech space wanting to improve my leadership skills..."
        value={chatInput}
        onChange={(e) => onChatInputChange(e.target.value)}
        className="min-h-[100px] resize-none"
        rows={4}
      />
    </div>
  );
}
