
import React from 'react';
import { Program } from '../types';

const PROGRAMS: Program[] = [
  { id: '1', name: 'MMA', image: 'https://images.unsplash.com/photo-1552072805-2a9039d00e57?q=80&w=800&auto=format&fit=crop' },
  { id: '2', name: 'Boxing', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=800&auto=format&fit=crop' },
  { id: '3', name: 'Bodybuilding', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop' },
  { id: '4', name: 'Cardio', image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=800&auto=format&fit=crop' },
];

const Programs: React.FC = () => {
  return (
    <section>
      <div className="mb-6">
        <h2 className="text-2xl font-display font-bold uppercase italic leading-none">Our Programs</h2>
        <div className="h-1.5 w-12 bg-primary mt-2 rounded-full"></div>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {PROGRAMS.map((program) => (
          <div 
            key={program.id} 
            className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-900 cursor-pointer shadow-lg active:scale-95 transition-all"
          >
            <img 
              src={program.image} 
              alt={program.name} 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-4 left-4">
              <p className="font-display text-white text-lg font-bold uppercase tracking-tight">
                {program.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Programs;
