
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';

export function WelcomeHeader() {
  const { user } = useAuth();
  
  const displayName = user?.user_metadata?.username || 
                      user?.user_metadata?.full_name || 
                      'User';

  return (
    <div className="text-center mb-8 bg-gradient-to-r from-blue-25 to-purple-25 p-8 rounded-2xl border border-blue-50">
      <h1 className="text-4xl font-light text-gray-800 mb-3">
        Welcome Back, {displayName}!
      </h1>
      <p className="text-xl text-gray-600 font-light">Continue your career development journey</p>
    </div>
  );
}
