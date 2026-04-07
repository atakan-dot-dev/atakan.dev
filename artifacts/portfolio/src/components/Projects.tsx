'use client';

import { motion } from 'framer-motion';
import type { GitHubRepo } from '@/lib/github';
import { ArrowUpRight, Star, GitFork, ExternalLink } from 'lucide-react';

interface ProjectsProps {
  repos: GitHubRepo[];
}

export function Projects({ repos }: ProjectsProps) {
  return (
    <section id="projects" className="w-full py-32 px-6 md:px-12 max-w-5xl mx-auto border-t border-border/50">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-sm font-mono tracking-widest text-accent uppercase mb-4"
          >
            03 // Architecture
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-primary"
          >
            Open Source & Experiments
          </motion.p>
        </div>
        <motion.a 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          href="https://github.com/atakandel"
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary hover:text-accent font-mono text-sm flex items-center gap-2 transition-colors"
        >
          View GitHub <ArrowUpRight className="w-4 h-4" />
        </motion.a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {repos.map((repo, idx) => (
          <motion.a
            key={repo.name}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group block p-6 rounded-lg bg-surface border border-border hover:border-accent/40 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent-dim to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-medium text-primary group-hover:text-accent transition-colors truncate pr-4">
                  {repo.name}
                </h3>
                <ExternalLink className="w-5 h-5 text-secondary group-hover:text-accent transition-colors shrink-0 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 duration-300" />
              </div>
              
              <p className="text-secondary text-sm leading-relaxed mb-6 flex-grow">
                {repo.description || 'No description provided.'}
              </p>
              
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-secondary mt-auto pt-4 border-t border-border/50">
                {repo.language && (
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    {repo.language}
                  </span>
                )}
                {repo.stargazers_count > 0 && (
                  <span className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5" />
                    {repo.stargazers_count}
                  </span>
                )}
                <span className="text-border ml-auto">
                  {new Date(repo.updated_at).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
