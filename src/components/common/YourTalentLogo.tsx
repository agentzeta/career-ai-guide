
import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Star, Zap, Crown } from 'lucide-react';

interface YourTalentLogoProps {
  variant?: 'full' | 'compact' | 'icon' | 'header' | 'minimal';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  linkTo?: string;
  className?: string;
}

export const YourTalentLogo: React.FC<YourTalentLogoProps> = ({ 
  variant = 'full', 
  size = 'md',
  linkTo = '/dashboard',
  className = ""
}) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
    xl: 'w-12 h-12'
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-xl',
    xl: 'text-2xl'
  };

  const LogoIcon = () => (
    <div className="relative">
      <div className={`relative ${sizeClasses[size]} bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-600 rounded-xl shadow-md transform hover:rotate-3 transition-all duration-300 hover:shadow-lg`}>
        <div className="absolute inset-1 bg-gradient-to-br from-white/30 to-transparent rounded-lg"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="text-white drop-shadow-sm" size={size === 'sm' ? 12 : size === 'md' ? 16 : size === 'lg' ? 20 : 24} />
        </div>
        <Star className="absolute -top-0.5 -left-0.5 w-2 h-2 text-yellow-400 animate-pulse opacity-80" />
        <Zap className="absolute -bottom-0.5 -right-0.5 w-2 h-2 text-orange-400 animate-bounce opacity-80" style={{ animationDelay: '0.5s' }} />
      </div>
      <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full animate-pulse opacity-70" style={{ animationDelay: '1s' }}></div>
    </div>
  );

  const LogoText = () => (
    <div className="flex flex-col">
      <span className={`${textSizes[size]} font-black bg-gradient-to-r from-cyan-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent hover:from-teal-600 hover:to-cyan-600 transition-all leading-none tracking-wider lowercase`}>
        your talent
      </span>
      {(variant === 'full' || variant === 'header') && size !== 'sm' && (
        <span className="text-[10px] text-cyan-500 font-semibold tracking-[0.15em] uppercase">
          ai career platform
        </span>
      )}
    </div>
  );

  const renderLogo = () => {
    switch (variant) {
      case 'icon':
        return <LogoIcon />;
      case 'minimal':
        return (
          <div className="flex items-center space-x-2">
            <Crown className="w-6 h-6 text-cyan-600" />
            <span className="font-bold text-cyan-700">YT</span>
          </div>
        );
      case 'compact':
        return (
          <div className="flex items-center space-x-2">
            <LogoIcon />
            <span className={`${textSizes[size]} font-bold text-cyan-700`}>YourTalent</span>
          </div>
        );
      default:
        return (
          <div className="flex items-center space-x-3 group">
            <LogoIcon />
            <LogoText />
          </div>
        );
    }
  };

  if (linkTo) {
    return (
      <Link to={linkTo} className={`flex items-center ${className}`}>
        {renderLogo()}
      </Link>
    );
  }

  return (
    <div className={`flex items-center ${className}`}>
      {renderLogo()}
    </div>
  );
};

export default YourTalentLogo;
