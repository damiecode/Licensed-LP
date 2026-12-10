import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    { number: '01', user: 'License holder', action: 'Applies or renews online and uploads training records and medical certificate.' },
    { number: '02', user: 'Automatic checks', action: 'Required documents, ratings and expiry dates are checked before review.' },
    { number: '03', user: 'Authority', action: 'Licensing officers review, approve or request more information.' },
    { number: '04', user: 'Digital license', action: 'A verifiable license is issued, with reminders before it next expires.' },
  ];

  return (
    <div className="section bg-surface border-y border-border">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="eyebrow">How it works</p>
          <h2 className="section-title">From application to renewal</h2>
        </div>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <li key={step.number} className="card p-6 bg-bg">
              <div className="flex items-center justify-between mb-6">
                <span className="w-11 h-11 rounded-xl bg-primary text-primary-fg flex items-center justify-center font-semibold">
                  {step.number}
                </span>
                <span className="pill bg-primary/10 text-primary">{step.user}</span>
              </div>
              <h3 className="text-xl font-semibold text-fg mb-2">{step.user}</h3>
              <p className="text-muted leading-relaxed">{step.action}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default HowItWorks;
