
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-white/5 py-4">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <i className="fa-solid fa-video text-white"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center">
              DreamStream <span className="text-blue-500 ml-1">AI</span>
            </h1>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] leading-none">
              Powered by Veo 3
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-400">
          <a href="#" className="hover:text-white transition-colors text-white border-b-2 border-blue-500 pb-1">Studio</a>
          <a href="#" className="hover:text-white transition-colors">Showcase</a>
          <a href="#" className="hover:text-white transition-colors">Tutorials</a>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="text-sm font-semibold bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg transition-all border border-white/10 text-white">
            <i className="fa-solid fa-gear"></i>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
