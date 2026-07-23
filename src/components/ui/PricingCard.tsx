import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Button from './Button';
import { useConsultation } from '@/context/ConsultationContext';
import { staggerItem } from '@/animations';
import { useCountUp } from '@/hooks';
import type { ComponentType } from 'react';

interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  tagline: string;
  highlight?: boolean;
  badge?: string;
  features: readonly string[];
}

interface PricingCardProps {
  plan: PricingPlan;
  icon?: ComponentType<{ className?: string }>;
}

export default function PricingCard({ plan, icon: Icon }: PricingCardProps) {
  const { open } = useConsultation();

  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className={`relative flex h-full flex-col rounded-2xl border p-7 ${
        plan.highlight
          ? 'border-primary bg-white shadow-xl ring-2 ring-primary/20'
          : 'border-line bg-white shadow-soft'
      }`}
    >
      {plan.badge && (
        <span
          className={`absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wide ${
            plan.highlight ? 'bg-gradient-primary text-white' : 'bg-accent text-white'
          }`}
        >
          {plan.badge}
        </span>
      )}
      <div className="mb-5">
        <div className="flex items-center gap-2">
          {Icon && (
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-bg text-primary">
              <Icon className="h-5 w-5" />
            </span>
          )}
          <h3 className="text-xl font-bold text-ink">{plan.name}</h3>
        </div>
        <p className="mt-2 text-sm text-ink-muted">{plan.tagline}</p>
      </div>
      <div className="mb-6 flex items-baseline gap-1">
        <span className="text-4xl font-bold text-ink">${plan.price}</span>
        <span className="text-sm font-medium text-ink-muted">{plan.period}</span>
      </div>
      <ul className="mb-7 flex-1 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-ink-light">
            <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary-bg text-primary">
              <Check className="h-3 w-3" />
            </span>
            {f}
          </li>
        ))}
      </ul>
      <Button
        variant={plan.highlight ? 'gradient' : 'outline'}
        className="w-full"
        onClick={() => open(plan.name)}
      >
        Get Started
      </Button>
    </motion.div>
  );
}

interface FeatureCardProps {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
  features?: readonly string[];
}

export function FeatureCard({ icon: Icon, title, description, features }: FeatureCardProps) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group rounded-2xl border border-line bg-white p-7 shadow-soft transition-shadow duration-300 hover:shadow-lg"
    >
      <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-bg text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mb-2 text-lg font-bold text-ink">{title}</h3>
      <p className="mb-4 text-sm leading-relaxed text-ink-muted">{description}</p>
      {features && (
        <ul className="space-y-1.5">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs font-medium text-ink-light">
              <Check className="h-3.5 w-3.5 text-primary" />
              {f}
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}

interface StatsCardProps {
  value: number;
  suffix: string;
  label: string;
  start: boolean;
}

export function StatsCard({ value, suffix, label, start }: StatsCardProps) {
  const display = useCountUp(value, 2000, start);
  const formatted = value >= 1000 ? Math.round(display).toLocaleString() : display.toFixed(value % 1 === 0 ? 0 : 1);
  return (
    <motion.div
      variants={staggerItem}
      className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur"
    >
      <div className="text-4xl font-bold text-gradient lg:text-5xl">
        {formatted}
        {suffix}
      </div>
      <div className="mt-2 text-sm font-medium text-ink-inverse/70">{label}</div>
    </motion.div>
  );
}

interface BlogCardProps {
  post: {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    date: string;
    readTime: string;
    image: string;
  };
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-shadow duration-300 hover:shadow-lg"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-center gap-3 text-xs text-ink-muted">
          <span>{post.date}</span>
          <span className="h-1 w-1 rounded-full bg-ink-muted" />
          <span>{post.readTime}</span>
        </div>
        <h3 className="mb-2 text-lg font-bold leading-snug text-ink group-hover:text-primary transition-colors">
          {post.title}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-ink-muted">{post.excerpt}</p>
        <span className="text-sm font-semibold text-primary">Read more →</span>
      </div>
    </motion.article>
  );
}
