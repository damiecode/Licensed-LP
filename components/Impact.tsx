import React from 'react';
import { BookOpen, MousePointer2, Shield } from 'lucide-react';

const Impact: React.FC = () => {
  const impacts = [
    {
      title: 'Less manual work',
      desc: 'Applications arrive complete and pre-checked, so officers spend time on decisions, not paperwork.',
      icon: BookOpen,
    },
    {
      title: 'Fewer lapsed licenses',
      desc: 'Timely reminders and online renewal keep pilots, controllers and engineers current.',
      icon: MousePointer2,
    },
    {
      title: 'Trust at the ramp',
      desc: 'Inspectors and operators verify any license on the spot, which makes forgeries easy to catch.',
      icon: Shield,
    },
  ];

  return (
    <div className="section bg-surface border-y border-border">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 items-center gap-14 lg:gap-20">
          <div>
            <p className="eyebrow">Why it matters</p>
            <h2 className="section-title mb-6">
              Safer skies start with <br className="hidden sm:block" />
              <span className="text-primary">current licenses.</span>
            </h2>
            <p className="section-lead mb-10 max-w-xl">
              Every flight depends on licensed people. Licensed helps authorities keep those licenses valid, visible and verifiable.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border">
              <div>
                <p className="text-4xl font-semibold tracking-tight text-fg mb-2">24/7</p>
                <p className="text-muted text-xs font-medium uppercase tracking-wider">Online applications</p>
              </div>
              <div>
                <p className="text-4xl font-semibold tracking-tight text-fg mb-2">Instant</p>
                <p className="text-muted text-xs font-medium uppercase tracking-wider">License checks</p>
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
