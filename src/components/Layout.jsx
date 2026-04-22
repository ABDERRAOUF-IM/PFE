import React from 'react';
import Navbar from './Navbar';
import ThemeToggle from './ThemeToggle';

const Layout = ({ children, showNavbar = true, navItems, logoText }) => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 antialiased min-h-screen transition-colors duration-300">
      {showNavbar && <Navbar navItems={navItems} logoText={logoText} />}
      <main>
        {children}
      </main>
      <ThemeToggle />
    </div>
  );
};

export default Layout;
