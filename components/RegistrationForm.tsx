
import React, { useState } from 'react';
import { FormData } from '../types';

interface Props {
  onSubmit: (data: FormData) => void;
  isSubmitting: boolean;
}

const RegistrationForm: React.FC<Props> = ({ onSubmit, isSubmitting }) => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    gender: 'male',
    phone: '',
    email: '',
    height: '',
    weight: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section className="bg-white rounded-[2rem] p-8 shadow-2xl shadow-slate-200 border border-slate-50">
      <div className="mb-8">
        <h2 className="text-2xl font-display font-bold uppercase italic leading-none mb-2 text-slate-900">
          Member Registration
        </h2>
        <div className="h-1.5 w-12 bg-primary rounded-full"></div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase text-slate-500 ml-1">Full Name</label>
          <input 
            required
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-slate-900 placeholder-slate-400" 
            placeholder="Full Name" 
            type="text" 
          />
        </div>
        
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase text-slate-500 ml-1">Gender</label>
          <div className="grid grid-cols-2 gap-3">
            <button 
              type="button"
              onClick={() => setFormData(p => ({ ...p, gender: 'male' }))}
              className={`p-4 text-center rounded-2xl border-2 transition-all font-bold text-sm ${
                formData.gender === 'male' 
                  ? 'bg-primary/5 border-primary text-primary' 
                  : 'bg-slate-50 border-transparent text-slate-400'
              }`}
            >
              MALE
            </button>
            <button 
              type="button"
              onClick={() => setFormData(p => ({ ...p, gender: 'female' }))}
              className={`p-4 text-center rounded-2xl border-2 transition-all font-bold text-sm ${
                formData.gender === 'female' 
                  ? 'bg-primary/5 border-primary text-primary' 
                  : 'bg-slate-50 border-transparent text-slate-400'
              }`}
            >
              FEMALE
            </button>
          </div>
        </div>
        
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase text-slate-500 ml-1">Phone Number</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">+212</span>
            <input 
              required
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full bg-slate-50 border-none rounded-2xl p-4 pl-14 focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-slate-900 placeholder-slate-400" 
              placeholder="6 00 00 00 00" 
              type="tel" 
            />
          </div>
        </div>
        
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase text-slate-500 ml-1">Email Address</label>
          <input 
            required
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-slate-900 placeholder-slate-400" 
            placeholder="name@email.com" 
            type="email" 
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase text-slate-500 ml-1">Height (cm)</label>
            <input 
              required
              name="height"
              value={formData.height}
              onChange={handleChange}
              className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-slate-900 placeholder-slate-400" 
              placeholder="180" 
              type="number" 
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase text-slate-500 ml-1">Weight (kg)</label>
            <input 
              required
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-slate-900 placeholder-slate-400" 
              placeholder="75" 
              type="number" 
            />
          </div>
        </div>
        
        <button 
          disabled={isSubmitting}
          className="w-full bg-primary hover:bg-secondary disabled:opacity-50 text-white font-display font-bold py-5 rounded-2xl shadow-lg shadow-primary/30 transition-all active:scale-[0.97] text-xl uppercase tracking-wider mt-4 flex items-center justify-center" 
          type="submit"
        >
          {isSubmitting ? (
            <div className="h-6 w-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : 'Be a New Member'}
        </button>
        
        <p className="text-center text-[10px] text-slate-400 font-medium leading-relaxed px-4">
          By registering, you agree to M Fitness Terms & Conditions and Privacy Policy.
        </p>
      </form>
    </section>
  );
};

export default RegistrationForm;
