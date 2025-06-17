
import React from 'react';

const SkillsAssessmentHeader = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/40 rounded-2xl p-6 shadow-xl border border-slate-100/50 mb-6">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-50/20 via-indigo-50/20 to-purple-50/20"></div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-28 h-28 bg-gradient-to-tr from-indigo-100/10 to-transparent rounded-full translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="relative text-center space-y-3">
        <div className="flex justify-center items-center mb-3">
          <div className="relative p-2 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl shadow-lg">
            <div className="text-white text-2xl">🎯</div>
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full animate-pulse"></div>
          </div>
        </div>
        
        <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-indigo-800 bg-clip-text text-transparent leading-tight tracking-tight">
          Assess Your Skills
        </h1>
        
        <p className="text-base text-slate-600 max-w-xl mx-auto leading-relaxed font-light">
          Discover your strengths and identify areas for growth with AI-powered assessment
        </p>
      </div>
    </div>
  );
};

export default SkillsAssessmentHeader;
