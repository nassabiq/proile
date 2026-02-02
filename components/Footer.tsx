
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-slate-900 text-slate-500 dark:bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start">
            <a href="#" className="text-xl font-bold text-white mb-2">
              AR<span className="text-accent-dark">.DEV</span>
            </a>
            <p className="text-sm">Built with React, TypeScript & Tailwind CSS.</p>
          </div>

          <div className="flex items-center space-x-8 text-sm font-medium">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          <p className="text-xs">
            &copy; {new Date().getFullYear()} Alex Rivera. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
