
import React, { useState } from 'react';
import { Logo } from './navigation/Logo';
import { DesktopNavigation } from './navigation/DesktopNavigation';
import { UserMenu } from './navigation/UserMenu';
import { MobileNavigation } from './navigation/MobileNavigation';
import { MobileMenuButton } from './navigation/MobileMenuButton';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b-2 border-cyan-200 shadow-lg">
      <div className="max-w-full mx-auto px-4 lg:px-6">
        <div className="flex justify-between items-center h-16 relative">
          <Logo />
          <DesktopNavigation />
          <div className="flex-shrink-0 w-32"> {/* Reserve space for user menu */}
            <UserMenu />
          </div>
          <MobileMenuButton isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
        </div>
        <MobileNavigation isOpen={isOpen} onClose={() => setIsOpen(false)} />
      </div>
    </nav>
  );
};

export default Navigation;
