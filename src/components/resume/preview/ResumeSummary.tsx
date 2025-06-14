
import React from 'react';

interface ResumeSummaryProps {
  summary: string;
}

const ResumeSummary: React.FC<ResumeSummaryProps> = ({ summary }) => {
  if (!summary) return null;

  return (
    <section>
      <h2 className="text-xl font-medium text-gray-900 mb-4 border-b border-gray-200 pb-2">
        Professional Summary
      </h2>
      <p className="text-gray-700 leading-relaxed">{summary}</p>
    </section>
  );
};

export default ResumeSummary;
