
import React from 'react';

const InternshipFormHeader: React.FC = () => {
  return (
    <div className="text-center space-y-4">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg mb-4">
        <span className="text-2xl">🚀</span>
      </div>
      <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent mb-3">
        Internship Application
      </h2>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
        Tell us about yourself and your aspirations. We'll help you find the perfect internship opportunity.
      </p>
      <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto"></div>
    </div>
  );
};

export default InternshipFormHeader;
