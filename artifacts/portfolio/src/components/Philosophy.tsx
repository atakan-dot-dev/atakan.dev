'use client';

import { motion } from 'framer-motion';

export function Philosophy() {
  const tenets = [
    {
      title: "Determinism in a Probabilistic World",
      desc: "LLMs are inherently stochastic. The challenge of modern engineering is building deterministic, reliable wrappers around probabilistic engines.",
    },
    {
      title: "Depth Over Breadth",
      desc: "Frameworks come and go. The fundamentals of distributed systems, memory management, and clean abstraction are forever. I optimize for lasting knowledge.",
    },
    {
      title: "Aesthetics of Code",
      desc: "A well-architected system has an intrinsic beauty. Readability, modularity, and tight feedback loops aren't just practical—they are the hallmarks of craftsmanship.",
    }
  ];

  return (
    <section className="w-full py-32 px-6 md:px-12 max-w-5xl mx-auto border-t border-border/50">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        <div className="md:col-span-4">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-sm font-mono tracking-widest text-accent uppercase"
          >
            02 // Philosophy
          </motion.h2>
        </div>
        
        <div className="md:col-span-8 grid gap-12">
          {tenets.map((tenet, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group"
            >
              <h3 className="text-xl md:text-2xl font-medium text-primary mb-3 flex items-center gap-4">
                <span className="text-accent/50 font-mono text-sm">0{idx + 1}</span>
                {tenet.title}
              </h3>
              <p className="text-secondary leading-relaxed font-light pl-9 border-l border-transparent group-hover:border-accent/30 transition-colors duration-500">
                {tenet.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
