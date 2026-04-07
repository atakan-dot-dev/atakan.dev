'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Hero() {
  const text = "atakan.dev";
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(text.slice(0, i + 1));
      i++;
      if (i === text.length) {
        clearInterval(interval);
      }
    }, 120);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <section className="min-h-[100dvh] w-full flex flex-col justify-center px-6 md:px-12 max-w-5xl mx-auto relative pt-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="space-y-6"
      >
        <div className="font-mono text-accent text-sm md:text-base tracking-wider flex items-center gap-2">
          <span>{`>`}</span>
          <span className="inline-block">
            {displayText}
            <span className={`inline-block w-2 h-4 md:h-5 bg-accent ml-1 translate-y-[2px] ${showCursor ? 'opacity-100' : 'opacity-0'}`} />
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-primary max-w-4xl leading-[1.1]">
          I build systems <br className="hidden md:block" />
          <span className="text-secondary">that build systems.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-secondary max-w-2xl mt-8 font-light leading-relaxed">
          Web programmer transitioning into AI. I design and engineer sophisticated web applications, train models, and orchestrate agentic frameworks.
        </p>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="pt-12 flex items-center gap-6 font-mono text-sm"
        >
          <a href="#projects" className="group flex items-center gap-3 text-primary hover:text-accent transition-colors duration-300">
            <span className="w-8 h-[1px] bg-border group-hover:bg-accent transition-colors duration-300"></span>
            View the work
          </a>
        </motion.div>
      </motion.div>

      {/* Abstract background decorative element */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-accent-glow rounded-full blur-[150px] opacity-20 pointer-events-none" />
    </section>
  );
}
