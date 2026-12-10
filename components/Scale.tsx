import React from 'react';
import { Globe, Building2, ArrowUpDown, Code2 } from 'lucide-react';

const Scale: React.FC = () => {
  const points = [
    { title: 'Universal Interop', desc: 'Built on protocols that interface with global professional registries.', icon: Globe },
    { title: 'Multi-Agency Hub', desc: 'Consolidated infrastructure for aviation, maritime, and healthcare.', icon: Building2 },
    { title: 'Smart Logic', desc: 'Easily define validation rules for any industry-specific requirement.', icon: ArrowUpDown },
    { title: 'API connectivity', desc: 'High-throughput endpoints for seamless government integrations.', icon: Code2 },
  ];

  return (
    <div className="section">
      <div className="container-x">
        <div className="max-w-3xl mb-14">
          <p className="eyebrow">Global Scale</p>
          <h2 className="section-title mb-6">
            Governance Infrastructure <br className="hidden sm:block" /> built for the{' '}
            <span className="text-primary">future.</span>
          </h2>
          <p className="section-lead">
            Designed for multi-agency interoperability, Licensed provides the foundation for digital transformation in
            any sovereign jurisdiction.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map(({ title, desc, icon: Icon }) => (
            <div key={title} className="card p-6">
              <div className="icon-tile mb-6">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg text-fg mb-2">{title}</h3>
              <p className="text-muted leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Scale;
