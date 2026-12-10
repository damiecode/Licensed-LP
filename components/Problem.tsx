import React from 'react';
import { Download, Lock, Clock } from 'lucide-react';

const Problem: React.FC = () => {
  const painPoints = [
    {
      title: 'Fragmented Regulation',
      description:
        'Siloed data and disconnected systems lead to verification delays and a lack of global interoperability.',
      icon: Download,
    },
    {
      title: 'Insecure Issuance',
      description:
        'Paper credentials are prone to fraud. We replace legacy methods with high-integrity, cryptographically signed data.',
      icon: Lock,
    },
    {
      title: 'Economic Bottlenecks',
      description:
        'Months-long queues stifle market entry. We accelerate licensing to match the speed of modern commerce.',
      icon: Clock,
    },
  ];

  return (
    <div className="section bg-surface border-y border-border">
      <div className="container-x">
        <div className="max-w-3xl mb-14">
          <p className="eyebrow">The Challenge</p>
          <h2 className="section-title">
            Antiquated systems are holding back <span className="text-muted">economic transformation.</span>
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
