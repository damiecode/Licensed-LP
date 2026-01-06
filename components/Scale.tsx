import React from 'react';

const Scale: React.FC = () => {
  return (
    <div id="scale" className="py-24 md:py-32 bg-slate-950 text-white overflow-hidden relative border-t border-white/5">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
        <svg viewBox="0 0 400 400" className="w-full h-full" fill="currentColor">
          <circle cx="200" cy="200" r="150" fill="none" stroke="white" strokeWidth="0.5" />
          <path d="M200,50 L200,350 M50,200 L350,200" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-20">
          <h2 className="text-blue-400 font-bold text-sm uppercase tracking-[0.2em] mb-4">Built for Scale</h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold mb-8 tracking-tight">
            Governance Infrastructure <br /> at Global Scale.
          </h3>
          <p className="text-slate-400 text-xl leading-relaxed font-medium">
            Designed for multi-agency interoperability, Licensed provides the foundation for digital transformation in any jurisdiction.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Universal Interop", desc: "Designed to interface with international ID and professional registries.", icon: "🌍" },
            { title: "Multi-Regulator", desc: "Unified dashboard for aviation, healthcare, and financial authorities.", icon: "🏛️" },
            { title: "Smart Schemas", desc: "Easily define custom validation rules for unique industry requirements.", icon: "⚙️" },
            { title: "API-First Hub", desc: "Institutional-grade connectivity for seamless cross-agency integration.", icon: "🔌" }
          ].map((item, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all">
              <div className="text-3xl mb-6">{item.icon}</div>
              <h4 className="font-bold text-xl mb-3">{item.title}</h4>
              <p className="text-slate-400 leading-relaxed text-sm font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Scale;