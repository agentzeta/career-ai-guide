
import React from 'react';
import { GraduationCap, DollarSign, Compass, Sparkles } from 'lucide-react';

const InternshipsHeader: React.FC = () => {
  return (
    <>
      {/* Header with enhanced gradient background */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-cyan-50 rounded-3xl p-12 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-100/30 via-purple-100/30 to-cyan-100/30"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-200/20 to-transparent rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-cyan-200/20 to-transparent rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative text-center space-y-6">
          <div className="flex justify-center mb-6">
            <div className="relative p-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full shadow-lg">
              <Sparkles className="w-10 h-10 text-white" />
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent leading-tight">
            Give Wings to Your Career
          </h1>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Join an Internship Anytime of the Year
          </h2>
          
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Take the first step to finding an amazing internship. Tell us about yourself and let us match you with the perfect companies.
          </p>
          
          <div className="flex justify-center space-x-2 pt-4">
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>

      {/* Enhanced Motivational Section */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="text-center space-y-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-100 to-indigo-200 rounded-2xl flex items-center justify-center shadow-md">
            <GraduationCap className="w-10 h-10 text-indigo-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Gain Experience While Studying</h3>
          <p className="text-gray-600 leading-relaxed">
            Build real-world skills and experience that complement your academic learning. 
            Work on meaningful projects that enhance your resume and prepare you for your career.
          </p>
        </div>

        <div className="text-center space-y-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-100 to-emerald-200 rounded-2xl flex items-center justify-center shadow-md">
            <DollarSign className="w-10 h-10 text-emerald-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Earn Extra Income</h3>
          <p className="text-gray-600 leading-relaxed">
            Turn your skills into earning opportunities. Many internships offer competitive compensation 
            to help support your studies and reduce financial stress.
          </p>
        </div>

        <div className="text-center space-y-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-100 to-violet-200 rounded-2xl flex items-center justify-center shadow-md">
            <Compass className="w-10 h-10 text-violet-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Expand Your Horizons</h3>
          <p className="text-gray-600 leading-relaxed">
            Discover new industries, technologies, and career paths. Network with professionals 
            and explore opportunities you might never have considered before.
          </p>
        </div>
      </div>
    </>
  );
};

export default InternshipsHeader;
