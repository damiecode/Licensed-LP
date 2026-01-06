import React from 'react';

const Solution: React.FC = () => {
  const features = [
    {
      title: "Regulatory Dashboards",
      description: "A centralized command center for global agencies to process applications and monitor real-time compliance.",
      icon: "🏛️"
    },
    {
      title: "Universal Verification",
      description: "Instant QR-based checks for certifications like AOCs or Medical licenses across jurisdictions.",
      icon: "🔍"
    },
    {
      title: "Rule-Based Workflows",
      description: "Configurable approval routing that removes human bias and eliminates manual bottlenecks.",
      icon: "⚙️"
    },
    {
      title: "Secure Digital Seals",
      description: "Cryptographically signed certificates delivered instantly with high-grade security standards.",
      icon: "🛡️"
    }
  ];

  return (
    <div id="solution" className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="lg:w-1/2 z-10">
            <h2 className="text-blue-700 font-bold text-sm uppercase tracking-[0.2em] mb-4">The Solution</h2>
            <h3 className="text-3xl sm:text-5xl font-extrabold mb-10 text-slate-900 leading-tight">
              A Unified Framework for <br /> <span className="text-blue-600">Institutional Excellence.</span>
            </h3>
            
            <div className="grid sm:grid-cols-2 gap-10">
              {features.map((feat, i) => (
                <div key={i} className="space-y-4 group">
                  <div className="text-3xl grayscale group-hover:grayscale-0 transition-all">{feat.icon}</div>
                  <h4 className="font-bold text-xl text-slate-900">{feat.title}</h4>
                  <p className="text-slate-600 leading-relaxed font-medium">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full relative">
             <div className="relative h-[500px] flex items-center justify-center">
                <div className="absolute top-10 left-0 w-full bg-slate-900 rounded-[2.5rem] shadow-2xl border border-white/10 overflow-hidden transform -rotate-1">
                   <div className="h-8 bg-slate-800 border-b border-white/5 flex items-center px-4 space-x-1.5">
                      <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                      <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                      <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                   </div>
                   <div className="p-8 space-y-6">
                      <div className="flex items-center justify-between">
                         <div className="h-5 w-40 bg-white/10 rounded"></div>
                         <div className="h-8 w-24 bg-blue-600 rounded-lg"></div>
                      </div>
                      <div className="space-y-4">
                         <div className="h-12 w-full bg-white/5 rounded-xl border border-white/5 p-4 flex items-center justify-between">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Safety Certificate Review</span>
                            <div className="flex items-center space-x-2">
                               <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                               <span className="text-[10px] text-blue-300 font-bold">Active Review</span>
                            </div>
                         </div>
                         <div className="h-28 bg-white/5 rounded-2xl border border-white/5 p-5">
                            <div className="flex justify-between items-center mb-6">
                               <div className="h-3 w-1/3 bg-blue-500/20 rounded"></div>
                               <div className="h-2 w-1/6 bg-white/5 rounded"></div>
                            </div>
                            <div className="grid grid-cols-4 gap-3">
                               <div className="h-8 bg-white/10 rounded-lg"></div>
                               <div className="h-8 bg-white/10 rounded-lg"></div>
                               <div className="h-8 bg-blue-600 rounded-lg"></div>
                               <div className="h-8 bg-white/10 rounded-lg"></div>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="absolute bottom-10 -right-4 w-2/3 bg-white rounded-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-slate-200 transform rotate-2">
                   <div className="flex items-center space-x-3 mb-6">
                      <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-sm font-bold text-slate-900">Certificate Issued</p>
                   </div>
                   <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full w-full bg-blue-600"></div>
                   </div>
                   <p className="mt-4 text-[10px] text-slate-400 font-bold uppercase tracking-widest text-right">Verification Node Active</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Solution;