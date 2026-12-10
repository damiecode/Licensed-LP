import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const SIGNUP = 'https://licensed-app-woad.vercel.app/#/signup';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Solutions', href: '/#solution' },
    { name: 'How it works', href: '/#how-it-works' },
    { name: 'Impact', href: '/#impact' },
    { name: 'Who it\'s for', href: '/#for-who' },
  ];

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-300 ${
        isScrolled || open ? 'bg-bg/80 backdrop-blur-md border-border' : 'bg-transparent border-transparent'
      }`}
    >
      <div className="container-x">
        <div className="flex h-16 items-center justify-between gap-4 py-3">
          <a href="/" className="rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40" aria-label="Licensed home">
            <Logo />
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-muted hover:text-fg transition-colors">
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href={SIGNUP} target="_blank" rel="noopener noreferrer" className="btn-primary hidden md:inline-flex">
              Get Started
            </a>
            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-border bg-surface text-fg hover:bg-surface-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden pb-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-base font-medium text-fg hover:bg-surface-2"
              >
                {link.name}
              </a>
            ))}
            <a href={SIGNUP} target="_blank" rel="noopener noreferrer" className="btn-primary w-full mt-2">
              Get Started
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
