'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export function Contact() {
  const [state, setState] = useState<FormState>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formspreeId) return;

    setState('submitting');
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        setState('success');
        form.reset();
      } else {
        const json = await res.json().catch(() => ({}));
        setErrorMsg((json as { error?: string }).error ?? 'Something went wrong. Please try again.');
        setState('error');
      }
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
      setState('error');
    }
  }

  return (
    <section
      id="contact"
      className="w-full py-24 px-6 md:px-12 max-w-5xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <p className="font-mono text-accent text-xs tracking-widest uppercase mb-3">
          04 // Get in touch
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-3">
          Let&apos;s work together.
        </h2>
        <p className="text-secondary mb-10 max-w-lg leading-relaxed">
          Have a project in mind or just want to connect? Drop a message and I&apos;ll get back to you.
        </p>

        {!formspreeId ? (
          <div className="border border-border/50 rounded-lg p-6 font-mono text-sm text-secondary">
            <span className="text-accent">// </span>
            Contact form not yet configured. Set{' '}
            <span className="text-primary">NEXT_PUBLIC_FORMSPREE_ID</span> to enable it.
          </div>
        ) : state === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border border-accent/30 rounded-lg p-8 text-center"
          >
            <div className="font-mono text-accent text-sm mb-2">{'>'} message sent</div>
            <p className="text-primary font-medium">Thanks — I&apos;ll be in touch soon.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 max-w-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="font-mono text-xs text-secondary uppercase tracking-wider">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="bg-transparent border border-border/60 rounded-md px-4 py-2.5 text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-accent/60 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="font-mono text-xs text-secondary uppercase tracking-wider">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="bg-transparent border border-border/60 rounded-md px-4 py-2.5 text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-accent/60 transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="font-mono text-xs text-secondary uppercase tracking-wider">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project..."
                className="bg-transparent border border-border/60 rounded-md px-4 py-2.5 text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-accent/60 transition-colors resize-none"
              />
            </div>

            {state === 'error' && (
              <p className="font-mono text-xs text-red-400">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={state === 'submitting'}
              className="font-mono text-sm text-background bg-accent hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-2.5 rounded-md transition-colors"
            >
              {state === 'submitting' ? 'Sending...' : 'Send message'}
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
}
