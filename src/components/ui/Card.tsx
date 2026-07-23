import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerItem } from '@/animations';

interface CardProps {
  children: ReactNode;
  className?: string;
  glass?: boolean;
  hover?: boolean;
  animate?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = '', glass, hover, animate, onClick }: CardProps) {
  const base = glass
    ? 'glass rounded-2xl'
    : 'bg-surface-card rounded-2xl border border-line shadow-soft';
  const hoverCls = hover ? 'transition-all duration-300 hover:shadow-lg hover:-translate-y-1' : '';
  const Comp = animate ? motion.div : 'div';
  const props = animate ? { variants: staggerItem, ...fadeUp } : {};
  return (
    <Comp className={`${base} ${hoverCls} ${className}`} onClick={onClick} {...props}>
      {children}
    </Comp>
  );
}

interface SectionContainerProps {
  children: ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
}

export function SectionContainer({ children, className = '', id, dark }: SectionContainerProps) {
  return (
    <section
      id={id}
      className={`py-20 lg:py-28 ${dark ? 'bg-surface-dark text-ink-inverse' : ''} ${className}`}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  dark?: boolean;
}

export function SectionHeading({ eyebrow, title, subtitle, center, dark }: SectionHeadingProps) {
  return (
    <motion.div
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          className={`mb-3 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider ${dark ? 'bg-white/10 text-accent-light' : 'bg-primary-bg text-primary'}`}
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUp}
        className={`text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${dark ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={`mt-4 text-lg leading-relaxed ${dark ? 'text-ink-inverse/70' : 'text-ink-muted'}`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
