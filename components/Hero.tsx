
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[45vh] flex items-center justify-center text-center px-6 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.85)), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')` }}
      />
      
      <div className="relative z-10 space-y-4">
        <h1 className="font-display text-5xl font-extrabold text-white leading-tight uppercase tracking-tighter">
          Join Our <br /> 
          <span className="text-primary drop-shadow-[0_2px_2px_rgba(225,29,72,0.4)]">Fitness</span> <br /> 
          Community
        </h1>
        <p className="text-slate-300 font-display text-lg uppercase tracking-[0.25em] font-medium">
          Train Like A Boss
        </p>
      </div>
    </section>
  );
};

export default Hero;
