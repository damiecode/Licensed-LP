import React from 'react';

const CTA: React.FC = () => {
  return (
    <div id="cta" className="py-24 md:py-32 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none">
          <circle cx="10" cy="10" r="0.2" /><circle cx="90" cy="90" r="0.2" />
          <path d="M10 10 L90 90" stroke="white" strokeWidth="0.02" fill="none" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl sm:text-6xl font-extrabold mb-8 tracking-tight leading-tight">
          Ready to Modernize Your <br /> Compliance Infrastructure?
        </h2>
        <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
          Deploy a secure, scalable solution for your licensing and regulatory needs. 
          Experience a platform built for institutional-grade reliability.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a 
            href="https://licensed-app-woad.vercel.app/#/signup" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-12 py-5 bg-blue-600 text-white font-bold rounded-xl shadow-2xl hover:bg-blue-700 transition-all text-xl text-center"
          >
            Get Started
          </a>
          <button className="w-full sm:w-auto px-12 py-5 bg-slate-800 text-white border border-slate-700 font-bold rounded-xl hover:bg-slate-700 transition-all text-xl">
            Request a Demo
          </button>
        </div>
        
        <p className="mt-12 text-slate-500 text-[10px] font-bold tracking-[0.3em] uppercase">
          SECURE • TRANSPARENT • SCALABLE
        </p>
      </div>
    </div>
  );
};

export default CTA;