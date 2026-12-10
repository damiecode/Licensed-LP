import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    { number: '01', user: 'Applicant', action: 'Secure submission of identity data and professional credentials.' },
    { number: '02', user: 'System', action: 'Automated integrity checks and rule-based validation.' },
    { number: '03', user: 'Regulator', action: 'Strategic oversight and administrative approval workflows.' },
    { number: '04', user: 'Issuance', action: 'Instant delivery of verifiable digital certificates.' },
  ];

  return (
    <div className="section bg-surface border-y border-border">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="eyebrow">Infrastructure</p>
          <h2 className="section-title">Seamless Lifecycle Management</h2>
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
