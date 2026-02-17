import React from "react";

const Solution: React.FC = () => {
  const features = [
    {
      title: "Regulatory Dashboards",
      description:
        "Institutional-grade command centers for global agencies to monitor, audit, and manage high-volume licensing flows.",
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
          <rect width="7" height="9" x="3" y="3" rx="1" />
          <rect width="7" height="5" x="14" y="3" rx="1" />
          <rect width="7" height="9" x="14" y="12" rx="1" />
          <rect width="7" height="5" x="3" y="16" rx="1" />
        </svg>
      ),
    },
    {
      title: "Universal Verification",
      description:
        "Cross-border verification systems that allow instant, offline-capable credential checks via secure QR protocols.",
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
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M7 7h2v2H7z" />
          <path d="M7 15h2v2H7z" />
          <path d="M15 7h2v2h-2z" />
          <path d="M15 15h2v2h-2z" />
          <path d="M11 11h2v2h-2z" />
        </svg>
      ),
    },
    {
      title: "Policy-Driven Flows",
      description:
        "Automate complex approval hierarchies with customizable logic that eliminates manual error and administrative bias.",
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
          <path d="M12 2v4" />
          <path d="m16.2 4.8 2.9 2.9" />
          <path d="M18 12h4" />
          <path d="m16.2 19.2 2.9-2.9" />
          <path d="M12 18v4" />
          <path d="m4.8 19.2 2.9-2.9" />
          <path d="M2 12h4" />
          <path d="m4.8 4.8 2.9 2.9" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
    },
    {
      title: "Cryptographic Seals",
      description:
        "Ensure document integrity with enterprise-grade digital signatures that are verifiable anywhere in the world.",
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
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
  ];

  return (
    <div
      id="solution"
      className="py-24 md:py-32 bg-slate-50 relative overflow-hidden border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2 z-10">
            <h2 className="text-blue-600 font-semibold text-xs uppercase tracking-[0.3em] mb-6">
              The Solution
            </h2>
            <h3 className="text-4xl sm:text-6xl font-extrabold mb-12 text-slate-900 leading-tight font-display tracking-tight max-w-2xl">
              A Unified Framework for{" "}
              <span className="text-blue-600 italic">
                Institutional Excellence.
              </span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-16">
              {features.map((feat, i) => (
                <div key={i} className="group">
                  <div className="text-blue-600 mb-6 transition-transform group-hover:scale-110 duration-300">
                    {feat.icon}
                  </div>
                  <h4 className="font-semibold text-xl text-slate-900 mb-3 font-display tracking-tight leading-snug">
                    {feat.title}
                  </h4>
                  <p className="text-slate-600 leading-relaxed font-medium text-base">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 w-full relative h-[600px] hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-lg">
              <div className="absolute top-0 right-0 w-full bg-slate-900 rounded-[2.5rem] shadow-2xl border border-white/10 overflow-hidden transform -rotate-2">
                <div className="h-10 bg-slate-800/50 border-b border-white/5 flex items-center px-6 space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/30"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/30"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/30"></div>
                </div>
                <div className="p-10 space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="h-4 w-32 bg-white/20 rounded"></div>
                    <div className="h-8 w-24 bg-blue-600 rounded-lg"></div>
                  </div>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="h-12 w-full bg-white/5 rounded-xl border border-white/5 p-4 flex items-center justify-between"
                      >
                        <div className="h-2 w-24 bg-slate-500/40 rounded"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-12 -left-12 w-64 bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 transform rotate-3">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div className="h-3 w-20 bg-slate-100 rounded"></div>
                </div>
                <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-blue-600 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Solution;
