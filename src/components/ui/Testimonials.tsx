import { motion } from 'framer-motion';
import { MessageSquareQuote } from 'lucide-react';
import { fadeUp, staggerContainer } from '@/animations';

export default function Testimonials() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="mx-auto max-w-3xl text-center"
    >
      <motion.div
        variants={fadeUp}
        className="mb-6 flex justify-center"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-bg text-primary">
          <MessageSquareQuote className="h-8 w-8" />
        </span>
      </motion.div>
      <motion.h3
        variants={fadeUp}
        className="text-2xl font-bold text-ink sm:text-3xl"
      >
        Client Success Stories
      </motion.h3>
      <motion.p
        variants={fadeUp}
        className="mt-3 text-base text-ink-muted"
      >
        Client success stories coming soon. We are collecting verified results from our
        real estate partners and will feature them here shortly.
      </motion.p>
      <motion.div
        variants={fadeUp}
        className="mt-8 flex justify-center gap-1"
      >
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-accent text-xl">★</span>
        ))}
      </motion.div>
    </motion.div>
  );
}
