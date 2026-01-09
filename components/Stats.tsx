
import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { label: 'Members', value: '500+' },
    { label: 'Trainers', value: '12' },
    { label: 'Open Days', value: '7/7' },
  ];

  return (
    <section className="grid grid-cols-3 gap-3 px-6 -mt-8 relative z-20 mb-12">
      {stats.map((stat, idx) => (
        <div 
          key={idx} 
          className="bg-white p-4 rounded-xl shadow-xl shadow-slate-200/50 text-center border border-slate-50 transform hover:-translate-y-1 transition-transform"
        >
          <span className="block font-display text-primary text-2xl font-bold leading-none mb-1.5">
            {stat.value}
          </span>
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest leading-none">
            {stat.label}
          </span>
        </div>
      ))}
    </section>
  );
};

export default Stats;
