import React from 'react';
import { LayoutDashboard, QrCode, Workflow, ShieldCheck, Check } from 'lucide-react';

const Solution: React.FC = () => {
  const features = [
    {
      title: 'Authority dashboard',
      description:
        'Review applications and renewals in one queue, see every license holder\'s status and keep an audit trail of decisions.',
      icon: LayoutDashboard,
    },
    {
      title: 'Instant verification',
      description:
        'Each license carries a QR code that inspectors, operators and employers can scan to confirm it is genuine and current.',
      icon: QrCode,
    },
    {
      title: 'Renewal reminders',
      description:
        'License holders are reminded before licenses, ratings or medical certificates expire, and can renew online.',
      icon: Workflow,
    },
    {
      title: 'Tamper-proof certificates',
      description:
        'Digitally signed certificates replace paper, so a forged or altered license is easy to spot.',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="section">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 items-center gap-14 lg:gap-20">
          <div>
            <p className="eyebrow">The Solution</p>
            <h2 className="section-title mb-12 max-w-2xl">
              One platform for the <span className="text-primary">whole license lifecycle.</span>
            </h2>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
              {features.map(({ title, description, icon: Icon }) => (
                <div key={title}>
                  <div className="icon-tile mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-lg text-fg mb-2">{title}</h3>
                  <p className="text-muted leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block" aria-hidden="true">
            <div className="relative max-w-lg ml-auto pb-12">
              <div className="card overflow-hidden">
                <div className="h-10 bg-surface-2 border-b border-border flex items-center px-5 gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-danger/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-warning/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-success/40" />
                </div>
                <div className="p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="h-4 w-32 bg-surface-2 rounded" />
                    <div className="h-8 w-24 bg-primary rounded-lg" />
                  </div>
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-12 w-full bg-bg rounded-xl border border-border px-4 flex items-center justify-between">
                        <div className="h-2 w-24 bg-muted/30 rounded" />
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="card absolute bottom-0 -left-10 w-64 p-6">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-success/10 text-success flex items-center justify-center">
                    <Check className="w-5 h-5" strokeWidth={2.5} />
                  </div>
                  <div className="h-3 w-20 bg-surface-2 rounded" />
                </div>
                <div className="h-1.5 w-full bg-surface-2 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-primary rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Solution;
