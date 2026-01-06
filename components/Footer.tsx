import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="max-w-sm">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-2xl font-bold tracking-tight">Licensed</span>
            </div>
            <p className="text-slate-500 text-base leading-relaxed font-medium">
              Powering the future of global digital licensing. Build trust and accelerate economic growth with institutional-grade technology.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 md:gap-24">
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-[10px]">Platform</h4>
              <ul className="space-y-4 text-slate-500 text-sm font-medium">
                <li><a href="#solution" className="hover:text-blue-400 transition-colors">Solutions</a></li>
                <li><a href="#scale" className="hover:text-blue-400 transition-colors">Governance</a></li>
                <li><a href="#impact" className="hover:text-blue-400 transition-colors">Impact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-[10px]">Resources</h4>
              <ul className="space-y-4 text-slate-500 text-sm font-medium">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Legal</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">API Status</a></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-[10px]">Global Contact</h4>
              <p className="text-slate-500 text-sm font-medium">contact@licensed.global</p>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">
          <p>© {new Date().getFullYear()} Licensed Infrastructure Systems.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;