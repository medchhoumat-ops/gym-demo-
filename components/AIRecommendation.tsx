
import React from 'react';
import { TrainingAdvice } from '../types';

interface Props {
  advice: TrainingAdvice;
  onReset: () => void;
}

const AIRecommendation: React.FC<Props> = ({ advice, onReset }) => {
  return (
    <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v8"></path><path d="m4.93 4.93 5.66 5.66"></path><path d="M2 12h8"></path><path d="m4.93 19.07 5.66-5.66"></path><path d="M12 22v-8"></path><path d="m19.07 19.07-5.66-5.66"></path><path d="M22 12h-8"></path><path d="m19.07 4.93-5.66 5.66"></path></svg>
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center">
              <span className="text-primary font-bold">AI</span>
            </div>
            <h3 className="font-display text-xl font-bold uppercase italic">Your Custom Plan</h3>
          </div>
          <button onClick={onReset} className="text-slate-500 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        
        <p className="text-slate-300 text-sm mb-6 leading-relaxed">
          {advice.summary}
        </p>
        
        <ul className="space-y-3">
          {advice.recommendations.map((rec, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="text-primary font-bold">0{i+1}</span>
              <span className="text-slate-100">{rec}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AIRecommendation;
