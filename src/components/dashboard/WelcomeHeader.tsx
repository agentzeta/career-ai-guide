
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';

export function WelcomeHeader() {
  const { user } = useAuth();
  
  const displayName = user?.user_metadata?.username || 
                      user?.user_metadata?.full_name || 
                      'User';

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-cyan-50/40 rounded-2xl p-8 shadow-xl border border-slate-100/50 mb-8">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-50/20 via-blue-50/20 to-purple-50/20"></div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-100/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-28 h-28 bg-gradient-to-tr from-blue-100/10 to-transparent rounded-full translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="relative text-center space-y-3">
        <div className="flex justify-center items-center mb-3">
          <div className="relative p-2 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl shadow-lg">
            <div className="text-white text-2xl">🏠</div>
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full animate-pulse"></div>
          </div>
        </div>
        
        <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-cyan-700 to-blue-800 bg-clip-text text-transparent leading-tight tracking-tight">
          Welcome Back, {displayName}!
        </h1>
        
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-light">
          Continue your career development journey
        </p>
      </div>
    </div>
  );
}
