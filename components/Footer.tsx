
import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 mb-20">
          <div className="max-w-sm">
            <Logo isLight={true} className="mb-8" />
            <p className="text-slate-400 text-base leading-relaxed font-medium">
              Powering the future of global digital licensing. Build trust and accelerate economic growth with institutional-grade technology that scales with your governance needs.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 lg:gap-24">
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-[0.25em] text-[10px] text-blue-500">Platform</h4>
              <ul className="space-y-4 text-slate-500 text-sm font-medium">
                <li><a href="#solution" className="hover:text-blue-400 transition-colors">Solutions</a></li>
                <li><a href="#scale" className="hover:text-blue-400 transition-colors">Governance</a></li>
                <li><a href="#impact" className="hover:text-blue-400 transition-colors">Impact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-[0.25em] text-[10px] text-blue-500">Resources</h4>
              <ul className="space-y-4 text-slate-500 text-sm font-medium">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Legal Framework</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">API Connectivity</a></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-bold text-white mb-6 uppercase tracking-[0.25em] text-[10px] text-blue-500">Global Contact</h4>
              <p className="text-slate-400 text-sm font-medium mb-2">contact@licensed.global</p>
              <div className="flex space-x-4 mt-6">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">
          <p>© {new Date().getFullYear()} Licensed Infrastructure Systems Inc.</p>
          <div className="flex space-x-10">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
