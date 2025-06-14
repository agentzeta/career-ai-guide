
import React from 'react';
import { Button } from "@/components/ui/button";
import { Brain } from "lucide-react";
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
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <Brain className="text-white" size={20} />
          </div>
          <span className="text-xl font-medium text-gray-900">CareerAI Pro</span>
        </div>
        <div className="flex items-center space-x-4">
          {user ? (
            <Button 
              onClick={() => navigate('/dashboard')}
              className="bg-black hover:bg-gray-800 text-white"
            >
              Go to Dashboard
            </Button>
          ) : (
            <>
              <Button 
                onClick={() => navigate('/auth')}
                variant="ghost" 
                className="text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              >
                Sign In
              </Button>
              <Button 
                onClick={handleGetStarted}
                className="bg-black hover:bg-gray-800 text-white"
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
