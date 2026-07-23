import { motion } from 'framer-motion';
import { Calendar, Tag, User, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import { SectionContainer, SectionHeading } from '@/components/ui/Card';
import { BlogCard } from '@/components/ui/PricingCard';
import { BLOG_POSTS } from '@/data/content';
import { staggerContainer } from '@/animations';

const categories = ['All', 'Industry Insights', 'Guides', 'Case Studies'];

export default function Blog() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-hero py-24 text-white lg:py-32">
        <div className="container-page relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold sm:text-5xl lg:text-6xl">
            Insights & Resources
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mx-auto mt-6 max-w-2xl text-lg text-ink-inverse/70">
            Strategies, guides, and case studies for real estate lead generation.
          </motion.p>
        </div>
      </section>

      <SectionContainer>
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat, i) => (
            <button
              key={cat}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${i === 0 ? 'bg-primary text-white' : 'border border-line text-ink-light hover:bg-hover'}`}
            >
              {cat}
            </button>
          ))}
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </motion.div>
      </SectionContainer>
    </>
  );
}
