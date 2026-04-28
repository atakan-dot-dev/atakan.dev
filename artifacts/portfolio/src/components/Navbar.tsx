'use client';

import { LogoWide } from './LogoWide';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/30 backdrop-blur-md bg-background/80">
      <nav className="max-w-5xl mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
        <a
          href="#"
          className="text-primary hover:text-accent transition-colors duration-300 flex items-center"
          aria-label="Back to top"
        >
          <LogoWide className="h-5 w-auto" />
        </a>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/atakandel"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-secondary hover:text-accent transition-colors duration-300"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/company/atakan/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-secondary hover:text-accent transition-colors duration-300"
          >
            LinkedIn
          </a>
          <a
            href="#contact"
            className="font-mono text-xs text-background bg-accent hover:bg-accent/80 transition-colors duration-300 px-3 py-1.5 rounded-md"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
