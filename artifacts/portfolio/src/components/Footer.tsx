'use client';

import { motion } from 'framer-motion';
import { LogoMark } from './LogoMark';

export function Footer() {
  return (
    <footer className="w-full py-12 px-6 md:px-12 max-w-5xl mx-auto border-t border-border/50 mt-16 flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-3 text-secondary text-sm">
        <LogoMark className="h-5 w-auto text-accent" />
        <span>{new Date().getFullYear()} Atakan. All rights reserved.</span>
      </div>
      
      <div className="flex items-center gap-6">
        <a
          href="mailto:atakan@atakan.dev"
          className="font-mono text-sm text-secondary hover:text-accent transition-colors"
        >
          Email
        </a>
        <a
          href="https://github.com/atakandel"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-sm text-secondary hover:text-accent transition-colors"
        >
          GitHub
        </a>
        <a 
          href="https://www.linkedin.com/company/atakan/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="font-mono text-sm text-secondary hover:text-accent transition-colors flex items-center gap-2"
        >
          LinkedIn
          <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
        </a>
      </div>
    </footer>
  );
}
