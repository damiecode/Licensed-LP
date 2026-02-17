import React from "react";

const Impact: React.FC = () => {
  const impacts = [
    {
      title: "Operational Efficiency",
      desc: "Digitalize and automate the entire licensing lifecycle to eliminate manual bottlenecks.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
    },
    {
      title: "Compliance Velocity",
      desc: "Accelerate business operations and market entry with real-time digital verification.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
          <path d="m13 13 6 6" />
        </svg>
      ),
    },
    {
      title: "Immutable Trust",
      desc: "Eliminate forgery and transparency gaps through cryptographically secured registries.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        </svg>
      ),
    },
  ];

  return (
    <div
      id="impact"
      className="py-24 md:py-32 bg-slate-900 text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5 pointer-events-none dot-pattern bg-white"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <h2 className="text-blue-400 font-semibold text-xs uppercase tracking-[0.3em] mb-6">
              Impact Analysis
            </h2>
            <h3 className="text-4xl sm:text-6xl font-extrabold mb-10 tracking-tight leading-tight font-display">
              A Permanent Solution for <br />{" "}
              <span className="text-blue-400 italic">Global Governance.</span>
            </h3>
            <p className="text-slate-400 text-xl mb-12 font-medium leading-relaxed max-w-xl">
              Licensed provides the critical digital infrastructure needed to
              modernize regulation at sovereign scale.
            </p>

            <div className="grid grid-cols-2 gap-12 pt-12 border-t border-white/10">
              <div>
                <p className="text-5xl font-extrabold mb-3 font-display">90%</p>
                <p className="text-blue-400 text-xs font-bold uppercase tracking-[0.2em]">
                  Queue Reduction
                </p>
              </div>
              <div>
                <p className="text-5xl font-extrabold mb-3 font-display">
                  Global
                </p>
                <p className="text-blue-400 text-xs font-bold uppercase tracking-[0.2em]">
                  Standards Compliance
                </p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 grid gap-6">
            {impacts.map((item, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] flex items-start space-x-8 hover:bg-white/[0.07] transition-all duration-300"
              >
                <div className="text-blue-400 mt-1 shrink-0">{item.icon}</div>
                <div>
                  <h4 className="font-semibold text-2xl text-white mb-3 font-display tracking-tight leading-none">
                    {item.title}
                  </h4>
                  <p className="text-slate-400 text-lg leading-relaxed font-medium">
                    {item.desc}
                  </p>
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
