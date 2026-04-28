'use client';

import { LogoWide } from './LogoWide';

export function Navbar() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/30 backdrop-blur-md bg-background/80">
      <nav className="max-w-5xl mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
        <button
          onClick={scrollToTop}
          className="text-primary hover:text-accent transition-colors duration-300 flex items-center"
          aria-label="Back to top"
        >
          <LogoWide className="h-5 w-auto" />
        </button>

        <a
          href="https://linkedin.com/in/YOUR_LINKEDIN_HANDLE"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-secondary hover:text-accent transition-colors duration-300 flex items-center gap-2"
        >
          <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
          LinkedIn
        </a>
      </nav>
    </header>
  );
}
