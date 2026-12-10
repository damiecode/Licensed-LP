import React from 'react';
import { Building, Users, Shield, ArrowRight } from 'lucide-react';

const TargetAudience: React.FC = () => {
  const segments = [
    {
      name: 'SMEs & Corporate',
      desc: 'Simplify industrial permits, trade licenses, and safety certifications. We remove the bureaucratic friction so you can focus on sustainable growth.',
      img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800',
      icon: Building,
    },
    {
      name: 'Licensed Professionals',
      desc: 'Maintain your credentials with a single, portable digital identity. Verified instantly for high-stakes roles in aviation, healthcare, or law.',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
      icon: Users,
    },
    {
      name: 'Government Agencies',
      desc: 'Modernize your national registries with automated issuance and fraud prevention. Build an ecosystem of trust through secure infrastructure.',
      img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800',
      icon: Shield,
    },
  ];

  return (
    <div className="section">
      <div className="container-x">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="eyebrow">Ecosystem Partners</p>
          <h2 className="section-title mb-6">
            Built for Global <br className="hidden sm:block" />
            <span className="text-primary">Regulatory Success.</span>
          </h2>
          <p className="section-lead">
            Our platform connects every stakeholder in the licensing lifecycle through a single, secure, and intuitive
            digital interface.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {segments.map(({ name, desc, img, icon: Icon }) => (
            <div key={name} className="card overflow-hidden flex flex-col group">
              <div className="aspect-[16/10] overflow-hidden bg-surface-2">
                <img
                  src={img}
                  alt={name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="icon-tile mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-semibold text-fg mb-2">{name}</h3>
                <p className="text-muted leading-relaxed">{desc}</p>
                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 text-primary font-medium text-sm rounded-lg hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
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
