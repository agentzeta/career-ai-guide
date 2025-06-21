
import React from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import YourTalentLogo from '@/components/common/YourTalentLogo';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="w-full py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <YourTalentLogo variant="full" size="lg" linkTo="/" />
        
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => navigate('/auth')}>
            Sign In
          </Button>
          <Button onClick={() => navigate('/auth')}>
            Get Started
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
