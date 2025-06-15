
import React from 'react';
import { Button } from "@/components/ui/button";
import { Sparkles, Star, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Header: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/auth');
    }
  };

  return (
    <header className="relative z-10 px-6 py-4 border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            {/* Main logo container with gradient background */}
            <div className="relative w-12 h-12 bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-600 rounded-2xl shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-300">
              {/* Inner glow effect */}
              <div className="absolute inset-1 bg-gradient-to-br from-white/30 to-transparent rounded-xl"></div>
              
              {/* Main sparkles icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="text-white drop-shadow-sm" size={24} />
              </div>
              
              {/* Floating accent icons */}
              <Star className="absolute -top-1 -left-1 w-3 h-3 text-yellow-400 animate-pulse" />
              <Zap className="absolute -bottom-1 -right-1 w-3 h-3 text-orange-400 animate-bounce" style={{ animationDelay: '0.5s' }} />
              
              {/* Animated ring */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-2xl opacity-20 animate-ping"></div>
            </div>
            
            {/* Additional floating elements */}
            <div className="absolute top-0 right-0 w-2 h-2 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute bottom-1 left-0 w-1.5 h-1.5 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
          </div>
          
          <div className="flex flex-col">
            <span className="text-xl font-black bg-gradient-to-r from-cyan-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent leading-none tracking-wider lowercase">
              your talent
            </span>
            <span className="text-[10px] text-cyan-500 font-semibold tracking-[0.15em] uppercase">
              ai career platform
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          {user ? (
            <Button 
              onClick={() => navigate('/dashboard')}
              className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white font-semibold"
            >
              Go to Dashboard
            </Button>
          ) : (
            <>
              <Button 
                onClick={() => navigate('/auth')}
                variant="ghost" 
                className="text-cyan-600 hover:text-teal-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50"
              >
                Sign In
              </Button>
              <Button 
                onClick={handleGetStarted}
                className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white font-semibold"
              >
                Get Started
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
