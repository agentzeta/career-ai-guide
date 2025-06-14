
import React from "react";
import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

interface AssessmentLoadingProps {
  message?: string;
}

export default function AssessmentLoading({ message = "Generating Your Assessment" }: AssessmentLoadingProps) {
  return (
    <Card className="max-w-2xl mx-auto p-8 border border-gray-200 shadow-sm">
      <div className="text-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
        <h3 className="text-xl font-medium text-gray-900 mb-2">{message}</h3>
        <p className="text-gray-600 font-light">
          Creating comprehensive questions tailored to your goals...
        </p>
      </div>
    </Card>
  );
}
