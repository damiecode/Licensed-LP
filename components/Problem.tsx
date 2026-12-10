import React from 'react';
import { Download, Lock, Clock } from 'lucide-react';

const Problem: React.FC = () => {
  const painPoints = [
    {
      title: 'Paper-based renewals',
      description:
        'Pilots, controllers and engineers renew licenses, ratings and medicals on paper forms, often in person, again and again.',
      icon: Download,
    },
    {
      title: 'Hard to verify, easy to forge',
      description:
        'Ramp inspectors and employers have no quick way to confirm a paper license is genuine and still valid.',
      icon: Lock,
    },
    {
      title: 'Lapses and backlogs',
      description:
        'Missed expiry dates ground qualified people, while authority staff work through manual queues.',
      icon: Clock,
    },
  ];

  return (
    <div className="section bg-surface border-y border-border">
      <div className="container-x">
        <div className="max-w-3xl mb-14">
          <p className="eyebrow">The Challenge</p>
          <h2 className="section-title">
            Aviation licensing still runs <span className="text-muted">on paper and queues.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {painPoints.map(({ title, description, icon: Icon }) => (
            <div key={title} className="card p-6 sm:p-8 bg-bg">
              <div className="icon-tile mb-6">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-semibold text-fg mb-3">{title}</h3>
              <p className="text-muted leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Problem;
