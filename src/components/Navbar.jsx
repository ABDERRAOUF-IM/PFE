import React, { useState } from 'react';
import Button from './Button';

const Navbar = ({ navItems = ['Services', 'Plans', 'Experts', 'About'], logoText = 'NutriWell' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-all">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.location.href = '/'}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-background-dark shadow-[0_0_15px_rgba(25,230,94,0.3)] group-hover:scale-105 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-apple">
                <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" />
                <path d="M10 2c1 .5 2 2 2 5" />
              </svg>
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">{logoText}</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map(item => (
              <a 
                key={item} 
                className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors" 
                href={`#${item.toLowerCase()}`}
              >
                {item}
              </a>
            ))}
          </nav>
          
          <div className="hidden md:flex items-center gap-4">
            <a href="/login" className="text-sm font-bold text-slate-900 dark:text-white hover:text-primary transition-colors">Log In</a>
            <Button href="/signup" variant="primary">
              Get Started
            </Button>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-slate-600 dark:text-slate-300" aria-label="Toggle menu">
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu">
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <nav className="flex flex-col gap-4">
            {navItems.map(item => (
              <a key={item} className="text-lg font-bold text-slate-900 dark:text-white" href="#" onClick={() => setMobileMenuOpen(false)}>{item}</a>
            ))}
            <hr className="border-slate-100 dark:border-slate-800" />
            <a href="/login" className="text-lg font-bold text-slate-900 dark:text-white">Log In</a>
            <Button href="/signup" variant="primary">Get Started</Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
