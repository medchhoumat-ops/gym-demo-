
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 bg-primary rounded flex items-center justify-center">
          <span className="text-white font-display font-bold text-xl italic leading-none">M</span>
        </div>
        <span className="font-display font-bold tracking-tight text-xl uppercase">
          MFITNESS <span className="text-primary italic">GYM</span>
        </span>
      </div>
      <button className="p-2 text-slate-800 hover:bg-slate-50 rounded-lg transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>
      </button>
    </header>
  );
};

export default Navbar;
