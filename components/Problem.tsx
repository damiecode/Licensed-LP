import React from 'react';

const Problem: React.FC = () => {
  const painPoints = [
    {
      title: "Fragmented Regulation",
      description: "Siloed data and disconnected systems lead to verification delays and lack of global interoperability.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0014 11V5a2 2 0 00-2-2H8a2 2 0 00-2 2v6c0 1.715.43 3.33 1.187 4.744M12 11c0-3.517 1.009-6.799 2.753-9.571m3.44 2.04l-.054.09A10.003 10.003 0 0110 11V5a2 2 0 012-2h4a2 2 0 012 2v6c0 1.715-.43 3.33-1.187 4.744" />
        </svg>
      )
    },
    {
      title: "Insecure Issuance",
      description: "Paper licenses are prone to fraud and forgery, making it difficult for international bodies to trust local credentials.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    },
    {
      title: "Economic Bottlenecks",
      description: "Months-long approval queues stifle market entry for businesses and professionals in critical industries.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    }
  ];

  return (
    <div className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-40"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-20">
          <h2 className="text-blue-700 font-bold text-sm uppercase tracking-[0.2em] mb-4">The Challenge</h2>
          <p className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Antiquated systems are holding back <br /> <span className="text-slate-400">economic transformation.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {painPoints.map((point, index) => (
            <div key={index} className="bg-white p-10 rounded-2xl border border-slate-100 group hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                {point.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{point.title}</h3>
              <p className="text-slate-600 text-lg leading-relaxed font-medium">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Problem;