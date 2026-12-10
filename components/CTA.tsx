import { linkClick } from '../lib/router';
import React from 'react';

const CTA: React.FC = () => {
  return (
    <div className="section">
      <div className="container-x">
        <div className="card px-6 py-14 sm:px-12 sm:py-20 text-center">
          <h2 className="section-title mb-6 max-w-3xl mx-auto">
            Ready to Modernize Your <br className="hidden sm:block" /> Compliance Infrastructure?
          </h2>
          <p className="section-lead mb-10 max-w-2xl mx-auto">
            Deploy a secure, scalable solution for your licensing and regulatory needs. Experience a platform built for
            institutional-grade reliability.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a href="https://licensed-app-woad.vercel.app/#/signup" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Get Started
            </a>
            <a href="/demo" onClick={linkClick} className="btn-secondary">
              Request a Demo
            </a>
          </div>

          <p className="mt-10 text-muted text-xs font-medium tracking-[0.2em] uppercase">
            SECURE • TRANSPARENT • SCALABLE
          </p>
        </div>
      </div>
    </div>
  );
};

export default CTA;
