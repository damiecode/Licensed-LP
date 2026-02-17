import React from "react";

const Scale: React.FC = () => {
  const points = [
    {
      title: "Universal Interop",
      desc: "Built on protocols that interface with global professional registries.",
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
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
      ),
    },
    {
      title: "Multi-Agency Hub",
      desc: "Consolidated infrastructure for aviation, maritime, and healthcare.",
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
          <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
          <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
          <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
          <path d="M10 6h4" />
          <path d="M10 10h4" />
          <path d="M10 14h4" />
          <path d="M10 18h4" />
        </svg>
      ),
    },
    {
      title: "Smart Logic",
      desc: "Easily define validation rules for any industry-specific requirement.",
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
          <path d="m21 16-4 4-4-4" />
          <path d="M17 20V4" />
          <path d="m3 8 4-4 4 4" />
          <path d="M7 4v16" />
        </svg>
      ),
    },
    {
      title: "API connectivity",
      desc: "High-throughput endpoints for seamless government integrations.",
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
          <path d="m18 10 4 4-4 4" />
          <path d="m6 10-4 4 4 4" />
          <path d="m14.5 4-5 20" />
        </svg>
      ),
    },
  ];

  return (
    <div
      id="scale"
      className="py-24 md:py-32 bg-slate-950 text-white overflow-hidden relative border-t border-white/5"
    >
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full"
          fill="currentColor"
        >
          <circle
            cx="200"
            cy="200"
            r="150"
            fill="none"
            stroke="white"
            strokeWidth="0.5"
          />
          <path
            d="M200,50 L200,350 M50,200 L350,200"
            stroke="white"
            strokeWidth="0.5"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-24">
          <h2 className="text-blue-400 font-semibold text-xs uppercase tracking-[0.3em] mb-6">
            Global Scale
          </h2>
          <h3 className="text-4xl sm:text-6xl font-extrabold mb-8 tracking-tight font-display leading-tight">
            Governance Infrastructure <br /> built for the{" "}
            <span className="text-blue-400">future.</span>
          </h3>
          <p className="text-slate-400 text-xl leading-relaxed font-medium">
            Designed for multi-agency interoperability, Licensed provides the
            foundation for digital transformation in any sovereign jurisdiction.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((item, i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/10 p-10 rounded-[2rem] hover:bg-white/[0.08] transition-all duration-300 group"
            >
              <div className="text-blue-400 mb-8 transition-transform group-hover:scale-110">
                {item.icon}
              </div>
              <h4 className="font-semibold text-xl mb-4 font-display tracking-tight leading-tight">
                {item.title}
              </h4>
              <p className="text-slate-400 leading-relaxed text-base md:text-lg font-medium">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Scale;
