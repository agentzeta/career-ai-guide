
import React from "react";

interface SelectionSummaryProps {
  selectedGoals: string[];
  selectedSkills: string[];
  chatInput: string;
}

export default function SelectionSummary({ selectedGoals, selectedSkills, chatInput }: SelectionSummaryProps) {
  const hasContent = selectedGoals.length > 0 || selectedSkills.length > 0 || chatInput.trim();
  
  if (!hasContent) return null;

  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <h3 className="font-medium text-gray-900 mb-3">Your Selection:</h3>
      <div className="space-y-2">
        {selectedGoals.length > 0 && (
          <div>
            <span className="text-sm text-gray-600">Goals: </span>
            <span className="text-sm text-gray-900">{selectedGoals.join(', ')}</span>
          </div>
        )}
        {selectedSkills.length > 0 && (
          <div>
            <span className="text-sm text-gray-600">Skills: </span>
            <span className="text-sm text-gray-900">{selectedSkills.join(', ')}</span>
          </div>
        )}
        {chatInput.trim() && (
          <div>
            <span className="text-sm text-gray-600">Additional context: </span>
            <span className="text-sm text-gray-900">{chatInput.substring(0, 100)}{chatInput.length > 100 ? '...' : ''}</span>
          </div>
        )}
      </div>
    </div>
  );
}
