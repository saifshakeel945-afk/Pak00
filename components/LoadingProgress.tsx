
import React, { useState, useEffect } from 'react';
import { REASSURING_MESSAGES } from '../constants';

interface LoadingProgressProps {
  status: string;
}

const LoadingProgress: React.FC<LoadingProgressProps> = ({ status }) => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % REASSURING_MESSAGES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-6 glass-panel rounded-2xl">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <i className="fa-solid fa-film text-blue-400 animate-pulse text-xl"></i>
        </div>
      </div>
      <div className="text-center space-y-2">
        <p className="text-xl font-medium text-white tracking-wide">
          {REASSURING_MESSAGES[messageIndex]}
        </p>
        <p className="text-sm text-gray-400 font-light italic">
          {status}
        </p>
      </div>
      <div className="w-full max-w-xs bg-gray-800 h-1.5 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 w-full animate-[shimmer_2s_infinite]"></div>
      </div>
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default LoadingProgress;
