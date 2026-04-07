'use client';

import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="w-full py-32 px-6 md:px-12 max-w-5xl mx-auto border-t border-border/50 relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        <div className="md:col-span-4">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-sm font-mono tracking-widest text-accent uppercase"
          >
            01 // Background
          </motion.h2>
        </div>
        
        <div className="md:col-span-8 space-y-8 text-lg md:text-xl text-secondary leading-relaxed font-light">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            My foundation is in the web. For years, I have been building full-stack applications, 
            obsessing over architecture, performance, and the craft of shipping resilient software.
            I understand how the internet is wired together, from database queries down to the browser render cycle.
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Recently, my focus has shifted toward intelligence. I am deeply immersed in the world of large 
            language models — fine-tuning, training, and deploying them. But models alone are just 
            functions. True value emerges when they are given agency.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-primary"
          >
            Right now, I am building agentic frameworks that connect LLMs to real-world APIs, 
            allowing them to reason, plan, and execute complex workflows autonomously.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
