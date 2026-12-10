import React from 'react';
import { BookOpen, MousePointer2, Shield } from 'lucide-react';

const Impact: React.FC = () => {
  const impacts = [
    {
      title: 'Operational Efficiency',
      desc: 'Digitalize and automate the entire licensing lifecycle to eliminate manual bottlenecks.',
      icon: BookOpen,
    },
    {
      title: 'Compliance Velocity',
      desc: 'Accelerate business operations and market entry with real-time digital verification.',
      icon: MousePointer2,
    },
    {
      title: 'Immutable Trust',
      desc: 'Eliminate forgery and transparency gaps through cryptographically secured registries.',
      icon: Shield,
    },
  ];

  return (
    <div className="section bg-surface border-y border-border">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 items-center gap-14 lg:gap-20">
          <div>
            <p className="eyebrow">Impact Analysis</p>
            <h2 className="section-title mb-6">
              A Permanent Solution for <br className="hidden sm:block" />
              <span className="text-primary">Global Governance.</span>
            </h2>
            <p className="section-lead mb-10 max-w-xl">
              Licensed provides the critical digital infrastructure needed to modernize regulation at sovereign scale.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border">
              <div>
                <p className="text-4xl font-semibold tracking-tight text-fg mb-2">90%</p>
                <p className="text-muted text-xs font-medium uppercase tracking-wider">Queue Reduction</p>
              </div>
              <div>
                <p className="text-4xl font-semibold tracking-tight text-fg mb-2">Global</p>
                <p className="text-muted text-xs font-medium uppercase tracking-wider">Standards Compliance</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            {impacts.map(({ title, desc, icon: Icon }) => (
              <div key={title} className="card bg-bg p-6 flex items-start gap-5">
                <div className="icon-tile shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-fg mb-1">{title}</h3>
                  <p className="text-muted leading-relaxed">{desc}</p>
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
