import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 transition-colors duration-300 border-t bg-slate-100/80 dark:bg-slate-950/80 border-slate-200 dark:border-slate-800/60">
      <div className="flex flex-col items-center justify-between px-6 mx-auto max-w-7xl md:flex-row">
        
        {/* Left Side: Brand info */}
        <div className="mb-6 text-center md:mb-0 md:text-left">
          <h3 className="text-lg font-bold text-transparent bg-gradient-to-r from-primary-600 to-indigo-500 bg-clip-text dark:from-primary-400 dark:to-indigo-300">
            ManiPortfolio
          </h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Crafting premium digital experiences with clean, modern code.
          </p>
        </div>

        {/* Center: Social Icons */}
        <div className="flex items-center mb-6 space-x-5 md:mb-0">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:scale-115 hover:shadow-md transition-all duration-200"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:scale-115 hover:shadow-md transition-all duration-200"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:contact@example.com"
            className="p-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:scale-115 hover:shadow-md transition-all duration-200"
            aria-label="Email Address"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        {/* Right Side: Scroll back top & Copyright */}
        <div className="flex flex-col items-center md:items-end">
          <button
            onClick={scrollToTop}
            className="p-2 mb-4 transition-all duration-200 rounded-lg shadow-sm bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-primary-600 hover:text-white dark:hover:bg-primary-500 dark:hover:text-white"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <span className="text-xs text-slate-400 dark:text-slate-500">
            &copy; {new Date().getFullYear()} ManiPortfolio. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
