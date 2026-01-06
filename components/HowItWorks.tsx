import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: "01",
      user: "Applicant",
      action: "Secure submission of identity and professional credentials.",
      color: "blue"
    },
    {
      number: "02",
      user: "System",
      action: "Automated compliance checks and data validation.",
      color: "slate"
    },
    {
      number: "03",
      user: "Regulator",
      action: "Multi-level administrative review and approval workflow.",
      color: "blue"
    },
    {
      number: "04",
      user: "Issuance",
      action: "Secure digital delivery of verifiable licenses.",
      color: "slate"
    }
  ];

  return (
    <div className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-blue-700 font-bold text-sm uppercase tracking-[0.2em] mb-4">Workflow</h2>
          <p className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Seamless Lifecycle Management
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2"></div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black mb-6 border-4 border-white shadow-xl ${
                  step.color === 'blue' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-white'
                }`}>
                  {step.number}
                </div>
                <div className="mb-2">
                   <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                     {step.user}
                   </span>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{step.user}</h4>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  {step.action}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;