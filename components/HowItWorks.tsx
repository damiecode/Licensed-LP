import React from "react";

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: "01",
      user: "Applicant",
      action:
        "Secure submission of identity data and professional credentials.",
      color: "blue",
    },
    {
      number: "02",
      user: "System",
      action: "Automated integrity checks and rule-based validation.",
      color: "slate",
    },
    {
      number: "03",
      user: "Regulator",
      action: "Strategic oversight and administrative approval workflows.",
      color: "blue",
    },
    {
      number: "04",
      user: "Issuance",
      action: "Instant delivery of verifiable digital certificates.",
      color: "slate",
    },
  ];

  return (
    <div className="py-24 bg-white border-t border-slate-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-blue-600 font-semibold text-xs uppercase tracking-[0.25em] mb-4">
            Infrastructure
          </h2>
          <p className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-display leading-tight">
            Seamless Lifecycle Management
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[2.75rem] left-0 w-full h-px bg-slate-100 -z-0"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-black mb-8 border-4 border-white shadow-lg transition-transform hover:scale-105 duration-300 ${
                    step.color === "blue"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-900 text-white"
                  }`}
                >
                  {step.number}
                </div>
                <div className="mb-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100">
                    {step.user}
                  </span>
                </div>
                <h4 className="text-2xl font-semibold text-slate-900 mb-4 font-display tracking-tight">
                  {step.user}
                </h4>
                <p className="text-slate-600 text-base md:text-lg leading-relaxed font-medium">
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
