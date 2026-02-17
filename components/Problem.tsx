import React from "react";

const Problem: React.FC = () => {
  const painPoints = [
    {
      title: "Fragmented Regulation",
      description:
        "Siloed data and disconnected systems lead to verification delays and a lack of global interoperability.",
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
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" x2="12" y1="15" y2="3" />
        </svg>
      ),
    },
    {
      title: "Insecure Issuance",
      description:
        "Paper credentials are prone to fraud. We replace legacy methods with high-integrity, cryptographically signed data.",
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
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      ),
    },
    {
      title: "Economic Bottlenecks",
      description:
        "Months-long queues stifle market entry. We accelerate licensing to match the speed of modern commerce.",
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
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
  ];

  return (
    <div className="py-24 md:py-32 relative overflow-hidden bg-white">
      <div className="absolute inset-0 dot-pattern opacity-20"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-20">
          <h2 className="text-blue-600 font-semibold text-xs uppercase tracking-[0.3em] mb-6">
            The Challenge
          </h2>
          <p className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] font-display">
            Antiquated systems are holding back{" "}
            <span className="text-slate-400 italic">
              economic transformation.
            </span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {painPoints.map((point, index) => (
            <div key={index} className="group">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm border border-blue-100/50">
                {point.icon}
              </div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4 font-display tracking-tight">
                {point.title}
              </h3>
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
