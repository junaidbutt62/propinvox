import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem } from '@/animations';

interface TimelineItem {
  number: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: readonly TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-primary via-primary/30 to-transparent lg:left-1/2" />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="space-y-12"
      >
        {items.map((item, i) => (
          <motion.div
            key={item.number}
            variants={staggerItem}
            className={`relative flex gap-6 lg:gap-12 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
          >
            {/* Node */}
            <div className="absolute left-6 top-1 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-primary text-sm font-bold text-white shadow-primary lg:left-1/2">
              {item.number}
            </div>
            {/* Content */}
            <div className={`ml-16 lg:ml-0 lg:w-1/2 ${i % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:pl-16'}`}>
              <div className="rounded-2xl border border-line bg-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-md">
                <h3 className="mb-2 text-lg font-bold text-ink">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </div>
            </div>
            {/* Spacer for alternating layout */}
            <div className="hidden lg:block lg:w-1/2" />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
