
import React from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ContextSectionProps {
  chatInput: string;
  onChatInputChange: (value: string) => void;
}

export default function ContextSection({ chatInput, onChatInputChange }: ContextSectionProps) {
  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-100 shadow-sm">
      <div className="space-y-4">
        <div>
          <Label className="text-lg font-semibold text-amber-900 mb-3 block">
            Tell us more about your situation
          </Label>
          <p className="text-sm text-amber-700 mb-4">
            Describe your current role, industry, specific challenges, or anything else that would help us create a more personalized assessment
          </p>
        </div>
        
        <Textarea
          placeholder="Share details about your current role, industry experience, specific challenges you're facing, or any other context that would help us tailor your assessment..."
          value={chatInput}
          onChange={(e) => onChatInputChange(e.target.value)}
          className="min-h-[120px] border-amber-200 focus:border-amber-400 focus:ring-amber-400 bg-white text-amber-900 placeholder:text-amber-500"
          rows={5}
        />
      </div>
    </div>
  );
}
