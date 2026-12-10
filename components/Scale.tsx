import React from 'react';
import { Globe, Building2, ArrowUpDown, Code2 } from 'lucide-react';

const Scale: React.FC = () => {
  const points = [
    { title: 'Every license type', desc: 'Pilot, air traffic controller, engineer and cabin crew licenses, ratings and endorsements.', icon: Globe },
    { title: 'Built for aviation, ready for more', desc: 'Start with aviation personnel; extend later to maritime or other regulated professions.', icon: Building2 },
    { title: 'Your rules', desc: 'Set the documents, ratings and validity periods each license type requires.', icon: ArrowUpDown },
    { title: 'Online payments', desc: 'Collect license and renewal fees online, each payment tied to its application.', icon: Code2 },
  ];

  return (
    <div className="section">
      <div className="container-x">
        <div className="max-w-3xl mb-14">
          <p className="eyebrow">Built for regulators</p>
          <h2 className="section-title mb-6">
            Designed around how <br className="hidden sm:block" />
            <span className="text-primary">aviation authorities work.</span>
          </h2>
          <p className="section-lead">
            Licensed follows the personnel licensing process authorities already run, from first issue through every
            renewal, so your team keeps the final say on every approval.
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
