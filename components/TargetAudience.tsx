import React from 'react';
import Image from 'next/image';

const TargetAudience: React.FC = () => {
  const segments = [
    {
      name: "SMEs & Corporate",
      desc: "Streamline industrial permits, safety certifications, and commercial registrations without administrative delay.",
      img: "https://images.unsplash.com/photo-1554224155-1696413575a8?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Licensed Professionals",
      desc: "Manage credentials for high-stakes roles in aviation, medicine, and engineering through a single verified identity.",
      img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Regulatory Agencies",
      desc: "Empower organizations with powerful auditing, fraud prevention, and automated issuance infrastructure.",
      img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=400"
    }
  ];

  return (
    <div id="for-who" className="py-32 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-blue-700 font-bold text-sm uppercase tracking-[0.25em] mb-4">Who It&apos;s For</h2>
        <h3 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-20 tracking-tight leading-tight max-w-2xl mx-auto">
          Built for Global <br /> <span className="text-blue-600">Regulatory Success.</span>
        </h3>
        
        <div className="grid md:grid-cols-3 gap-10">
          {segments.map((seg, idx) => (
            <div key={idx} className="bg-white p-3 rounded-[2.5rem] shadow-sm border border-slate-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 text-left group">
              <div className="aspect-[4/3] rounded-[2rem] overflow-hidden mb-8 relative">
                <Image 
                  src={seg.img} 
                  alt={seg.name} 
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-90" 
                />
                <div className="absolute inset-0 bg-blue-900/10 group-hover:opacity-0 transition-opacity"></div>
              </div>
              <div className="px-6 pb-10">
                <h4 className="text-2xl font-bold text-slate-900 mb-4">{seg.name}</h4>
                <p className="text-slate-600 text-lg leading-relaxed font-medium">
                  {seg.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TargetAudience;
