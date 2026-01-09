
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white p-10 text-center border-t border-slate-900">
      <div className="mb-8">
        <div className="h-12 w-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4 transform rotate-12">
          <span className="text-white font-display font-bold text-3xl italic leading-none -rotate-12">M</span>
        </div>
        <span className="font-display font-bold tracking-tight text-2xl block uppercase">
          MFITNESS <span className="text-primary italic">GYM</span>
        </span>
      </div>
      
      <div className="space-y-6 mb-12">
        <div className="flex items-center justify-center gap-3 text-slate-300">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          <p className="text-sm font-semibold tracking-wide">Av. Mohammed VI, Temara</p>
        </div>
        
        <div className="flex items-center justify-center gap-3 text-slate-300">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
          <a href="tel:+212537611531" className="text-sm font-semibold tracking-wide hover:text-primary transition-colors">+212 537 61 15 31</a>
        </div>
        
        <div className="pt-6 border-t border-slate-900/50">
          <p className="text-[10px] font-bold uppercase text-slate-500 tracking-[0.2em] mb-4">Official Social Handles</p>
          <div className="flex flex-col gap-2 items-center">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400">Instagram:</span>
              <span className="text-xs font-bold text-primary">@mfitnesstemara</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400">Facebook:</span>
              <span className="text-xs font-bold text-primary">M Fitness Temara</span>
            </div>
          </div>
        </div>
      </div>
      
      <p className="text-[10px] text-slate-700 uppercase tracking-widest border-t border-slate-900/50 pt-8 leading-relaxed">
        © 2024 M Fitness Gym Temara. <br /> 
        <span className="opacity-50">Powered by Professional Fitness Excellence.</span>
      </p>
    </footer>
  );
};

export default Footer;
