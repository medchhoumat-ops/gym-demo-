
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Programs from './components/Programs';
import SocialLinks from './components/SocialLinks';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';
import AIRecommendation from './components/AIRecommendation';
import { FormData, TrainingAdvice } from './types';
import { generateTrainingPlan } from './services/geminiService';

const App: React.FC = () => {
  const [advice, setAdvice] = useState<TrainingAdvice | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  const handleSubmitRegistration = async (data: FormData) => {
    setLoadingAdvice(true);
    try {
      const result = await generateTrainingPlan(data);
      setAdvice(result);
    } catch (error) {
      console.error("Failed to generate training plan", error);
    } finally {
      setLoadingAdvice(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center">
      {/* Mobile-centric container */}
      <div className="w-full max-w-[480px] bg-white min-h-screen shadow-2xl relative overflow-x-hidden">
        <Navbar />
        <main className="pb-20">
          <Hero />
          <Stats />
          
          <div className="px-6 space-y-12">
            <Programs />
            <SocialLinks />
            
            {advice && (
              <AIRecommendation advice={advice} onReset={() => setAdvice(null)} />
            )}
            
            <RegistrationForm 
              onSubmit={handleSubmitRegistration} 
              isSubmitting={loadingAdvice} 
            />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
