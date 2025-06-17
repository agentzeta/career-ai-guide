
import React from 'react';
import { GraduationCap, DollarSign, Compass, Sparkles, Building2, Shuffle, Users } from 'lucide-react';

const InternshipsHeader: React.FC = () => {
  return (
    <>
      {/* Compact Header with Wings/Cherub */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/40 rounded-2xl p-6 shadow-xl border border-slate-100/50">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/20 via-indigo-50/20 to-purple-50/20"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-28 h-28 bg-gradient-to-tr from-indigo-100/10 to-transparent rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative text-center space-y-3">
          <div className="flex justify-center items-center mb-3">
            <div className="relative p-2 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl shadow-lg">
              <div className="text-white text-2xl">👼</div>
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-indigo-800 bg-clip-text text-transparent leading-tight tracking-tight">
            Give Wings to Your Career
          </h1>
          <h2 className="text-lg font-medium text-slate-700 mb-3 tracking-wide">
            Join an Internship Anytime of the Year
          </h2>
          
          <p className="text-base text-slate-600 max-w-xl mx-auto leading-relaxed font-light">
            Take the first step to finding an amazing internship. Tell us about yourself and let us match you with the perfect companies.
          </p>
        </div>
      </div>

      {/* Six Benefits in One Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="text-center space-y-3 p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100/50 hover:border-blue-200/50">
          <div className="w-12 h-12 mx-auto bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center shadow-sm">
            <GraduationCap className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-800">Gain Experience While Studying</h3>
        </div>

        <div className="text-center space-y-3 p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100/50 hover:border-emerald-200/50">
          <div className="w-12 h-12 mx-auto bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl flex items-center justify-center shadow-sm">
            <DollarSign className="w-6 h-6 text-emerald-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-800">Earn Extra Income</h3>
        </div>

        <div className="text-center space-y-3 p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100/50 hover:border-violet-200/50">
          <div className="w-12 h-12 mx-auto bg-gradient-to-br from-violet-50 to-violet-100 rounded-xl flex items-center justify-center shadow-sm">
            <Compass className="w-6 h-6 text-violet-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-800">Expand Your Horizons</h3>
        </div>

        <div className="text-center space-y-3 p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100/50 hover:border-orange-200/50">
          <div className="w-12 h-12 mx-auto bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl flex items-center justify-center shadow-sm">
            <Building2 className="w-6 h-6 text-orange-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-800">Get a Taste of Companies</h3>
        </div>

        <div className="text-center space-y-3 p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100/50 hover:border-pink-200/50">
          <div className="w-12 h-12 mx-auto bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl flex items-center justify-center shadow-sm">
            <Shuffle className="w-6 h-6 text-pink-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-800">Seek Variety</h3>
        </div>

        <div className="text-center space-y-3 p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100/50 hover:border-teal-200/50">
          <div className="w-12 h-12 mx-auto bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl flex items-center justify-center shadow-sm">
            <Users className="w-6 h-6 text-teal-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-800">Expand Network to Build Wealth</h3>
        </div>
      </div>
    </>
  );
};

export default InternshipsHeader;
