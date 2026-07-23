import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useState } from 'react';
import Accordion from '@/components/ui/Accordion';
import { SectionContainer, SectionHeading } from '@/components/ui/Card';
import { FAQS } from '@/data/content';
import { fadeUp, staggerContainer, staggerItem } from '@/animations';

export default function FAQ() {
  const [query, setQuery] = useState('');
  const filtered = FAQS.filter(
    (f) => f.q.toLowerCase().includes(query.toLowerCase()) || f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-hero py-24 text-white lg:py-32">
        <div className="container-page relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold sm:text-5xl lg:text-6xl">
            Frequently Asked Questions
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mx-auto mt-6 max-w-2xl text-lg text-ink-inverse/70">
            Everything you need to know about our lead generation services.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mx-auto mt-8 max-w-md">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions..."
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-sm text-white placeholder:text-ink-inverse/40 focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <SectionContainer>
        <div className="mx-auto max-w-3xl">
          {filtered.length > 0 ? (
            <Accordion items={[...filtered]} />
          ) : (
            <p className="text-center text-ink-muted">No results found. Try a different search.</p>
          )}
        </div>
      </SectionContainer>
    </>
  );
}
