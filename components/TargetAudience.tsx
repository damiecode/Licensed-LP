import React from "react";

const TargetAudience: React.FC = () => {
  const segments = [
    {
      name: "SMEs & Corporate",
      desc: "Simplify industrial permits, trade licenses, and safety certifications. We remove the bureaucratic friction so you can focus on sustainable growth.",
      img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="16" height="16" x="4" y="4" rx="2" />
          <path d="M9 22V12h6v10" />
          <path d="M15 2v2" />
          <path d="M9 2v2" />
        </svg>
      ),
    },
    {
      name: "Licensed Professionals",
      desc: "Maintain your credentials with a single, portable digital identity. Verified instantly for high-stakes roles in aviation, healthcare, or law.",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      name: "Government Agencies",
      desc: "Modernize your national registries with automated issuance and fraud prevention. Build an ecosystem of trust through secure infrastructure.",
      img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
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
      id="for-who"
      className="py-24 md:py-32 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-blue-600 font-semibold text-xs uppercase tracking-[0.3em] mb-4">
            Ecosystem Partners
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 font-display tracking-tight leading-tight">
            Built for Global <br />{" "}
            <span className="text-blue-600">Regulatory Success.</span>
          </h3>
          <p className="text-slate-600 text-lg md:text-xl font-medium leading-relaxed">
            Our platform connects every stakeholder in the licensing lifecycle
            through a single, secure, and intuitive digital interface.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {segments.map((seg, idx) => (
            <div
              key={idx}
              className="flex flex-col bg-slate-50 rounded-[2rem] border border-slate-100 overflow-hidden group transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/5 hover:-translate-y-1"
            >
              <div className="aspect-[16/11] overflow-hidden relative">
                <img
                  src={seg.img}
                  alt={seg.name}
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-900/10 group-hover:opacity-0 transition-opacity"></div>
              </div>

              <div className="p-8 md:p-10 flex flex-col flex-grow">
                <div className="w-12 h-12 rounded-xl bg-white text-blue-600 flex items-center justify-center mb-6 shadow-sm border border-slate-200">
                  {seg.icon}
                </div>
                <h4 className="text-2xl font-semibold text-slate-900 mb-4 font-display tracking-tight leading-tight">
                  {seg.name}
                </h4>
                <p className="text-slate-600 text-base md:text-lg leading-relaxed font-medium">
                  {seg.desc}
                </p>
                <div className="mt-auto pt-8">
                  <button className="inline-flex items-center text-blue-600 font-bold text-sm tracking-widest uppercase group-hover:translate-x-1 transition-transform">
                    Learn More
                    <svg
                      className="ml-2 w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TargetAudience;
