
import React from 'react';
import { GraduationCap, DollarSign, Compass, Sparkles } from 'lucide-react';

const InternshipsHeader: React.FC = () => {
  return (
    <>
      {/* Header with enhanced gradient background */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/40 rounded-3xl p-16 shadow-2xl border border-slate-100/50">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/20 via-indigo-50/20 to-purple-50/20"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-100/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-indigo-100/10 to-transparent rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative text-center space-y-8">
          <div className="flex justify-center mb-8">
            <div className="relative p-5 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl">
              <Sparkles className="w-12 h-12 text-white" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <h1 className="text-6xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-indigo-800 bg-clip-text text-transparent leading-tight tracking-tight">
            Give Wings to Your Career
          </h1>
          <h2 className="text-3xl font-medium text-slate-700 mb-6 tracking-wide">
            Join an Internship Anytime of the Year
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-light">
            Take the first step to finding an amazing internship. Tell us about yourself and let us match you with the perfect companies.
          </p>
          
          <div className="flex justify-center space-x-1 pt-6">
            <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
            <div className="w-1 h-1 bg-indigo-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-1 h-1 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      </div>

      {/* Simplified Motivational Section */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="text-center space-y-4 p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100/50 hover:border-blue-200/50">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center shadow-sm">
            <GraduationCap className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-slate-800">Gain Experience While Studying</h3>
        </div>

        <div className="text-center space-y-4 p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100/50 hover:border-emerald-200/50">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl flex items-center justify-center shadow-sm">
            <DollarSign className="w-8 h-8 text-emerald-600" />
          </div>
          <h3 className="text-xl font-semibold text-slate-800">Earn Extra Income</h3>
        </div>

        <div className="text-center space-y-4 p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100/50 hover:border-violet-200/50">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-violet-50 to-violet-100 rounded-xl flex items-center justify-center shadow-sm">
            <Compass className="w-8 h-8 text-violet-600" />
          </div>
          <h3 className="text-xl font-semibold text-slate-800">Expand Your Horizons</h3>
        </div>
      </div>
    </>
  );
};

export default InternshipsHeader;
