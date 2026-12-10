
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-24 lg:pt-52 lg:pb-48 overflow-hidden bg-slate-950">
      <div className="absolute inset-0 z-0 opacity-10 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1600" 
          alt="Global Network Abstract" 
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-slate-950/90"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="w-full lg:w-3/5 text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-bold uppercase tracking-widest mb-8">
              Institutional Digital Infrastructure
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white font-display leading-[1.1] mb-8">
              Modern Licensing, Built for <span className="text-blue-400">Scale</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              A secure digital platform for issuing, managing, and verifying licenses across industries and jurisdictions. 
              Modernize compliance with an evergreen infrastructure designed for trust.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a href="https://licensed-app-woad.vercel.app/#/signup" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xl transition-all text-lg text-center">
                Get Started
              </a>
              <a href="#cta" className="w-full sm:w-auto px-10 py-4 bg-white/5 border border-white/20 text-white font-bold rounded-xl hover:bg-white/10 transition-all text-lg backdrop-blur-sm text-center">
                Request a Demo
              </a>
            </div>
            
            <div className="mt-16 pt-8 border-t border-white/10 flex items-center justify-center lg:justify-start space-x-12">
               <div className="flex flex-col">
                 <span className="text-white font-bold text-3xl">SECURE</span>
                 <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">GLOBAL STANDARDS</span>
               </div>
               <div className="w-px h-10 bg-white/10"></div>
               <div className="flex flex-col">
                 <span className="text-white font-bold text-3xl">VERIFIED</span>
                 <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">INSTANT VALIDATION</span>
               </div>
            </div>
          </div>
          
          <div className="w-full lg:w-2/5 relative">
             <div className="relative group">
                <div className="bg-white rounded-3xl p-8 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] border border-slate-200">
                   <div className="flex items-center justify-between mb-8">
                      <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-700">
                         <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                         </svg>
                      </div>
                      <div className="px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-black uppercase tracking-widest rounded-full">
                         Status: Valid
                      </div>
                   </div>
                   <div className="space-y-4">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Digital License Record</p>
                      <div className="h-6 w-5/6 bg-slate-100 rounded-lg"></div>
                      <div className="h-4 w-2/3 bg-slate-100 rounded-lg"></div>
                      <div className="pt-6 border-t border-slate-100">
                         <div className="flex justify-between items-center">
                            <div>
                               <p className="text-[10px] uppercase text-slate-400 font-bold tracking-widest mb-1">RECORD ID.</p>
                               <p className="text-sm font-mono text-slate-800 font-bold">LCS-GLOBAL-VER-1</p>
                            </div>
                            <div className="w-12 h-12 bg-slate-50 rounded-lg p-1.5 opacity-60">
                               <svg viewBox="0 0 24 24" className="w-full h-full text-slate-800" fill="currentColor"><path d="M3 3h4v4H3V3zm14 0h4v4h-4V3zM3 17h4v4H3v-4zm10-7h4v4h-4v-4zM7 7h1v1H7V7zm10 0h1v1h-1V7zM7 17h1v1H7v-1zm10 7h4v4h-4v-4z"/></svg>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
                <div className="absolute -bottom-8 -left-8 bg-slate-900 text-white rounded-2xl p-5 shadow-2xl border border-white/10 hidden sm:block">
                   <div className="flex items-center space-x-3 mb-2">
                      <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                      <p className="text-xs font-bold text-slate-400 tracking-wider uppercase">Security Hash</p>
                   </div>
                   <p className="text-sm font-medium">Verified by Distributed Node</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
