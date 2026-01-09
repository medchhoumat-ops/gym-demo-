
import React from 'react';

const SocialLinks: React.FC = () => {
  return (
    <section className="bg-slate-50 rounded-3xl p-6 border border-slate-100 text-center">
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-5">Connect with us</p>
      <div className="flex flex-col gap-3">
        <a 
          href="#" 
          className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow active:scale-[0.98]"
        >
          <div className="w-10 h-10 bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 rounded-xl flex items-center justify-center text-white shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </div>
          <div className="text-left">
            <span className="block text-[10px] font-bold uppercase text-slate-400">Instagram</span>
            <span className="text-sm font-bold text-slate-800">@mfitnesstemara</span>
          </div>
        </a>
        
        <a 
          href="#" 
          className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow active:scale-[0.98]"
        >
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
          </div>
          <div className="text-left">
            <span className="block text-[10px] font-bold uppercase text-slate-400">Facebook</span>
            <span className="text-sm font-bold text-slate-800">M Fitness Temara</span>
          </div>
        </a>
      </div>
    </section>
  );
};

export default SocialLinks;
