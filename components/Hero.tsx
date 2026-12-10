import { linkClick } from '../lib/router';
import React from 'react';
import { Check, ShieldCheck, QrCode } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-0 bg-gradient-to-b from-primary/[0.06] via-transparent to-transparent"
      />
      <div className="container-x relative">
        <div className="grid lg:grid-cols-12 items-center gap-14 lg:gap-16">
          <div className="lg:col-span-7 text-center lg:text-left">
            <span className="pill bg-primary/10 text-primary border border-primary/20 mb-6">
              Aviation Personnel Licensing
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-fg mb-6">
              Aviation licensing, <span className="text-primary">without the paperwork.</span>
            </h1>
            <p className="text-lg text-muted leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0">
              Licensed helps civil aviation authorities issue, renew and verify licenses for pilots, air traffic
              controllers and engineers online, so license holders stay current and inspectors can check a license in seconds.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
              <a href="https://licensed-app-woad.vercel.app/#/signup" target="_blank" rel="noopener noreferrer" className="btn-primary">
                Get Started
              </a>
              <a href="/demo" onClick={linkClick} className="btn-secondary">
                Request a Demo
              </a>
            </div>

            <div className="mt-12 pt-8 border-t border-border flex items-center justify-center lg:justify-start gap-10">
              <div className="flex flex-col">
                <span className="text-fg font-semibold text-2xl tracking-tight">ONLINE</span>
                <span className="text-muted text-xs font-medium uppercase tracking-wider">APPLY &amp; RENEW</span>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="flex flex-col">
                <span className="text-fg font-semibold text-2xl tracking-tight">VERIFIABLE</span>
                <span className="text-muted text-xs font-medium uppercase tracking-wider">CHECK ANY LICENSE</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">
            <div className="relative">
              <div className="card p-6 sm:p-8 sm:pb-14">
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-xl bg-success/10 text-success flex items-center justify-center">
                    <Check className="w-6 h-6" strokeWidth={2.5} />
                  </div>
                  <span className="pill bg-success/10 text-success">Status: Valid</span>
                </div>
                <div className="space-y-4">
                  <p className="text-xs font-medium text-muted uppercase tracking-wider">Commercial Pilot License</p>
                  <div className="h-5 w-5/6 bg-surface-2 rounded-lg" />
                  <div className="h-4 w-2/3 bg-surface-2 rounded-lg" />
                  <div className="pt-6 border-t border-border flex justify-between items-center">
                    <div>
                      <p className="text-xs uppercase text-muted font-medium tracking-wider mb-1">LICENSE NO.</p>
                      <p className="text-sm font-mono text-fg font-semibold">CPL-A-004821</p>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-surface-2 text-muted flex items-center justify-center">
                      <QrCode className="w-7 h-7" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="card hidden sm:flex items-center gap-3 absolute -bottom-7 -left-6 px-5 py-4">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wider">Renewal due</p>
                  <p className="text-sm font-medium text-fg">Medical certificate · 42 days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
