import React from 'react';

const Impact: React.FC = () => {
  const impacts = [
    { title: "Operational Efficiency", desc: "Digitalize and automate the entire licensing lifecycle to eliminate manual bottlenecks.", icon: "🏛️" },
    { title: "Compliance Velocity", desc: "Accelerate business operations and market entry with real-time digital verification.", icon: "📈" },
    { title: "Immutable Trust", desc: "Eliminate forgery and transparency gaps through cryptographically secured data.", icon: "🛡️" }
  ];

  return (
    <div id="impact" className="py-24 md:py-32 bg-blue-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
         <svg viewBox="0 0 100 100" className="w-full h-full" fill="currentColor">
           <circle cx="20" cy="20" r="1"/><circle cx="80" cy="80" r="1"/>
           <path d="M20 20 L80 80" stroke="white" strokeWidth="0.05"/>
         </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="lg:w-1/2">
            <h2 className="text-blue-300 font-bold text-sm uppercase tracking-[0.2em] mb-4">The Value</h2>
            <h3 className="text-3xl sm:text-5xl font-extrabold mb-10 tracking-tight leading-tight">
              A Permanent Solution for <br /> <span className="text-blue-300">Regulatory Governance.</span>
            </h3>
            <p className="text-blue-100/70 text-lg mb-12 font-medium leading-relaxed">
              Licensed provides a robust digital layer for modern regulation. 
              Engineered for absolute security and transparency across every institutional touchpoint.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-blue-800">
               <div>
                 <p className="text-4xl font-bold mb-2">Instant</p>
                 <p className="text-blue-300 text-[10px] font-bold uppercase tracking-widest">Verification Speed</p>
               </div>
               <div>
                 <p className="text-4xl font-bold mb-2">Global</p>
                 <p className="text-blue-300 text-[10px] font-bold uppercase tracking-widest">Access Support</p>
               </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 grid gap-6">
            {impacts.map((item, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-2xl flex items-start space-x-6 hover:bg-white/10 transition-all">
                <div className="text-4xl shrink-0 grayscale hover:grayscale-0 transition-all">{item.icon}</div>
                <div>
                  <h4 className="font-bold text-xl text-white mb-2">{item.title}</h4>
                  <p className="text-blue-100/60 text-base leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Impact;