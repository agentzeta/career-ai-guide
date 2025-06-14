
import React from 'react';

const BackgroundPattern: React.FC = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-5">
      <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-600 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-600 rounded-full blur-3xl"></div>
    </div>
  );
};

export default BackgroundPattern;
