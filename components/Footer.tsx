import React from 'react';
import Logo from './Logo';

const linkCls = 'text-muted hover:text-fg transition-colors';

const Footer: React.FC = () => {
  return (
    <footer className="bg-surface border-t border-border pt-16 pb-10">
      <div className="container-x">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-14">
          <div className="max-w-sm">
            <Logo className="mb-5" />
            <p className="text-muted leading-relaxed">
              Powering the future of global digital licensing. Build trust and accelerate economic growth with institutional-grade technology that scales with your governance needs.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 lg:gap-20">
            <div>
              <h4 className="text-fg font-semibold text-sm mb-4">Platform</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="/#solution" className={linkCls}>Solutions</a></li>
                <li><a href="/#scale" className={linkCls}>Governance</a></li>
                <li><a href="/#impact" className={linkCls}>Impact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-fg font-semibold text-sm mb-4">Resources</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className={linkCls}>Documentation</a></li>
                <li><a href="#" className={linkCls}>Legal Framework</a></li>
                <li><a href="#" className={linkCls}>API Connectivity</a></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-fg font-semibold text-sm mb-4">Global Contact</h4>
              <p className="text-muted text-sm mb-4">contact@licensed.global</p>
              <a
                href="#"
                className="w-9 h-9 rounded-xl border border-border bg-bg text-muted flex items-center justify-center hover:text-fg hover:bg-surface-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <span className="sr-only">LinkedIn</span>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted">
          <p>© {new Date().getFullYear()} Licensed Infrastructure Systems Inc.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className={linkCls}>Privacy Policy</a>
            <a href="#" className={linkCls}>Terms of Service</a>
            <a href="#" className={linkCls}>Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
