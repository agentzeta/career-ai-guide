
import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Star, Zap } from 'lucide-react';

export const Logo: React.FC = () => {
  return (
    <div className="flex items-center flex-shrink-0">
      <Link to="/dashboard" className="flex items-center space-x-3 group">
        {/* Enhanced logo container */}
        <div className="relative">
          <div className="relative w-10 h-10 bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-600 rounded-xl shadow-md transform group-hover:rotate-3 transition-all duration-300 group-hover:shadow-lg">
            <div className="absolute inset-1 bg-gradient-to-br from-white/30 to-transparent rounded-lg"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="text-white drop-shadow-sm group-hover:scale-110 transition-transform" size={20} />
            </div>
            <Star className="absolute -top-0.5 -left-0.5 w-2.5 h-2.5 text-yellow-400 animate-pulse opacity-80" />
            <Zap className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 text-orange-400 animate-bounce opacity-80" style={{ animationDelay: '0.5s' }} />
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity animate-pulse"></div>
          </div>
          <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full animate-pulse opacity-70" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="flex flex-col">
          <span className="text-xl font-black bg-gradient-to-r from-cyan-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent group-hover:from-teal-600 group-hover:to-cyan-600 transition-all leading-none tracking-wider lowercase">
            your talent
          </span>
          <span className="text-[10px] text-cyan-500 font-semibold hidden sm:block tracking-[0.15em] uppercase">
            ai career platform
          </span>
        </div>
      </Link>
    </div>
  );
};
