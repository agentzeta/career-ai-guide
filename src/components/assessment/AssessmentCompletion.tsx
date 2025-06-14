
import React from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AssessmentCompletion() {
  const navigate = useNavigate();

  return (
    <Card className="max-w-2xl mx-auto p-6 border border-gray-200 shadow-sm">
      <div className="text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-medium text-gray-900 mb-2">Assessment Complete!</h3>
        <p className="text-gray-600 font-light mb-4">
          Thank you for completing the comprehensive assessment. We're analyzing your responses to provide detailed insights.
        </p>
        <Button 
          onClick={() => navigate('/goal-selection')}
          className="bg-black text-white hover:bg-gray-800"
        >
          Continue to Goal Selection
        </Button>
      </div>
    </Card>
  );
}
