import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, ShieldCheck, Zap, Target, Users, BarChart3, Sparkles, CheckCircle2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import { SectionContainer, SectionHeading } from '@/components/ui/Card';
import { FeatureCard, StatsCard, BlogCard } from '@/components/ui/PricingCard';
import Accordion from '@/components/ui/Accordion';
import Timeline from '@/components/ui/Timeline';
import Testimonials from '@/components/ui/Testimonials';
import { useInView, useCountUp } from '@/hooks';
import { SERVICES, STATS, PROCESS_STEPS, INDUSTRIES, FAQS, PRICING_PLANS, BLOG_POSTS } from '@/data/content';
import { fadeUp, fadeLeft, fadeRight, staggerContainer, staggerItem, scaleIn, blurIn } from '@/animations';
import { useConsultation } from '@/context/ConsultationContext';

// ─── HERO ───────────────────────────────────────────────────────────
function Hero() {
  const { open } = useConsultation();
  return (
    <section className="relative overflow-hidden bg-gradient-hero pt-20 pb-32 text-white">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-20 top-20 h-96 w-96 rounded-full bg-primary/20 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 60, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-0 top-40 h-96 w-96 rounded-full bg-accent/10 blur-[120px]"
        />
      </div>
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="container-page relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-accent-light backdrop-blur"
          >
            <Sparkles className="h-4 w-4" />
            Premium Lead Generation for Real Estate
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Fill Your Pipeline with
            <span className="block text-gradient">High-Intent Leads</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-ink-inverse/70 sm:text-xl"
          >
            We source, verify, and deliver exclusive real estate leads — so you spend
            less time prospecting and more time closing deals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button size="lg" variant="gradient" onClick={() => open()} iconRight={<ArrowRight className="h-5 w-5" />}>
              Book Free Consultation
            </Button>
            <Link to="/pricing">
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                View Pricing
              </Button>
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-ink-inverse/50"
          >
            {['Exclusive leads', 'No long-term contracts', 'CRM integration', 'US-based team'].map((t) => (
              <span key={t} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-surface to-transparent" />
    </section>
  );
}

// ─── FEATURES ───────────────────────────────────────────────────────
function Features() {
  return (
    <SectionContainer id="features">
      <SectionHeading
        center
        eyebrow="What We Do"
        title="Everything you need to generate leads at scale"
        subtitle="From sourcing to verification to delivery, our platform handles the entire lead lifecycle so you can focus on closing."
      />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {SERVICES.slice(0, 4).map((s) => (
          <FeatureCard key={s.id} icon={s.icon} title={s.title} description={s.description} features={s.features} />
        ))}
      </motion.div>
      <div className="mt-10 text-center">
        <Link to="/services">
          <Button variant="ghost" iconRight={<ArrowRight className="h-4 w-4" />}>
            View all services
          </Button>
        </Link>
      </div>
    </SectionContainer>
  );
}

// ─── HOW IT WORKS ───────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { icon: Target, title: 'Define Your ICP', desc: 'We identify your ideal client profile and target market.' },
    { icon: Zap, title: 'Launch Campaigns', desc: 'Multi-channel outreach across cold calling, email, and data.' },
    { icon: ShieldCheck, title: 'Verify & Qualify', desc: 'Every lead is scrubbed, validated, and scored for intent.' },
    { icon: TrendingUp, title: 'Deliver & Scale', desc: 'Leads flow into your CRM in real time. You close.' },
  ];
  return (
    <SectionContainer dark id="how-it-works">
      <SectionHeading
        center
        dark
        eyebrow="How It Works"
        title="From cold list to closed deal in four steps"
        subtitle="A proven system that turns raw data into revenue-ready leads."
      />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            variants={staggerItem}
            className="relative rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-colors hover:bg-white/10"
          >
            <span className="absolute right-5 top-5 text-5xl font-bold text-white/5">{i + 1}</span>
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-white shadow-primary">
              <step.icon className="h-6 w-6" />
            </span>
            <h3 className="mb-2 text-lg font-bold text-white">{step.title}</h3>
            <p className="text-sm leading-relaxed text-ink-inverse/60">{step.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  );
}

// ─── STATISTICS ─────────────────────────────────────────────────────
function Statistics() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  return (
    <section className="relative overflow-hidden bg-surface-dark py-20 lg:py-28">
      <div className="container-page">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STATS.map((stat) => (
            <StatsCard key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} start={inView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── PRICING PREVIEW ────────────────────────────────────────────────
function PricingPreview() {
  const { open } = useConsultation();
  return (
    <SectionContainer id="pricing-preview">
      <SectionHeading
        center
        eyebrow="Pricing"
        title="Simple, transparent pricing"
        subtitle="Choose the plan that fits your pipeline. No hidden fees, no long-term contracts."
      />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-14 flex gap-6 overflow-x-auto pb-4 no-scrollbar sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4"
      >
        {PRICING_PLANS.map((plan) => {
          const Icon = SERVICES.find((s) => s.id === 'buyer-leads')?.icon || TrendingUp;
          const badge = 'badge' in plan ? plan.badge : undefined;
          return (
            <motion.div
              key={plan.id}
              variants={staggerItem}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className={`relative flex w-[280px] flex-shrink-0 flex-col rounded-2xl border p-6 sm:w-auto sm:flex-shrink ${
                plan.highlight ? 'border-primary bg-white shadow-xl ring-2 ring-primary/20' : 'border-line bg-white shadow-soft'
              }`}
            >
              {badge && (
                <span className={`absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-bold ${plan.highlight ? 'bg-gradient-primary text-white' : 'bg-accent text-white'}`}>
                  {badge}
                </span>
              )}
              <h3 className="text-lg font-bold text-ink">{plan.name}</h3>
              <p className="mt-1 text-xs text-ink-muted">{plan.tagline}</p>
              <div className="my-4 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-ink">${plan.price}</span>
                <span className="text-sm text-ink-muted">{plan.period}</span>
              </div>
              <ul className="mb-5 flex-1 space-y-2">
                {plan.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-ink-light">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.highlight ? 'gradient' : 'outline'}
                className="w-full"
                size="sm"
                onClick={() => open(plan.name)}
              >
                Get Started
              </Button>
            </motion.div>
          );
        })}
      </motion.div>
      <div className="mt-10 text-center">
        <Link to="/pricing">
          <Button variant="ghost" iconRight={<ArrowRight className="h-4 w-4" />}>
            Compare all plans
          </Button>
        </Link>
      </div>
    </SectionContainer>
  );
}

// ─── OUR PROCESS (Timeline) ─────────────────────────────────────────
function OurProcess() {
  return (
    <SectionContainer dark id="process">
      <SectionHeading
        center
        dark
        eyebrow="Our Process"
        title="A proven system, refined over thousands of campaigns"
        subtitle="Every step is designed to maximize lead quality and minimize wasted time."
      />
      <div className="mt-16">
        <Timeline items={PROCESS_STEPS} />
      </div>
    </SectionContainer>
  );
}

// ─── WHY REALTORS CHOOSE US ─────────────────────────────────────────
function WhyChooseUs() {
  const reasons = [
    { icon: ShieldCheck, title: 'Exclusive Leads', desc: 'Every lead is yours alone — never shared with another agent.' },
    { icon: Zap, title: 'Real-Time Delivery', desc: 'Leads arrive in your CRM within seconds of qualification.' },
    { icon: BarChart3, title: 'Transparent Analytics', desc: 'Track every lead, call, and conversion with a live dashboard.' },
    { icon: Users, title: 'US-Based Team', desc: 'Our callers and support staff are all based in the United States.' },
    { icon: Target, title: 'Intent-First Approach', desc: 'We target prospects showing real buying or selling signals.' },
    { icon: TrendingUp, title: 'Scalable Pipeline', desc: 'From 150 to 1,000+ leads/month — grow at your own pace.' },
  ];
  return (
    <SectionContainer id="why-us">
      <SectionHeading
        eyebrow="Why LeadNova"
        title="Why top-producing realtors choose us"
        subtitle="We are not a lead marketplace. We are your dedicated lead generation partner."
      />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {reasons.map((r) => (
          <motion.div
            key={r.title}
            variants={staggerItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="flex gap-4 rounded-2xl border border-line bg-white p-6 shadow-soft"
          >
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary-bg text-primary">
              <r.icon className="h-6 w-6" />
            </span>
            <div>
              <h3 className="mb-1 text-base font-bold text-ink">{r.title}</h3>
              <p className="text-sm leading-relaxed text-ink-muted">{r.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  );
}

// ─── INDUSTRIES ─────────────────────────────────────────────────────
function Industries() {
  return (
    <SectionContainer dark id="industries">
      <SectionHeading
        center
        dark
        eyebrow="Industries"
        title="Built for every corner of real estate"
        subtitle="Whether you sell homes, manage properties, or close loans — we have a lead engine for you."
      />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {INDUSTRIES.map((ind) => (
          <motion.div
            key={ind.name}
            variants={staggerItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors hover:bg-white/10"
          >
            <h3 className="mb-2 text-lg font-bold text-white">{ind.name}</h3>
            <p className="text-sm leading-relaxed text-ink-inverse/60">{ind.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  );
}

// ─── FAQ ────────────────────────────────────────────────────────────
function FAQSection() {
  return (
    <SectionContainer id="faq">
      <SectionHeading
        center
        eyebrow="FAQ"
        title="Questions? We have answers."
        subtitle="Everything you need to know about our lead generation services."
      />
      <div className="mx-auto mt-12 max-w-3xl">
        <Accordion items={[...FAQS]} />
      </div>
    </SectionContainer>
  );
}

// ─── CTA ────────────────────────────────────────────────────────────
function CTA() {
  const { open } = useConsultation();
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 text-center text-white sm:p-16 lg:p-20"
        >
          <div className="absolute inset-0">
            <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/20 blur-[100px]" />
          </div>
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
              Ready to fill your pipeline?
            </h2>
            <p className="mt-4 text-lg text-ink-inverse/70">
              Book a free 30-minute consultation. We will map out a lead generation strategy
              tailored to your market and goals.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" variant="gradient" onClick={() => open()} iconRight={<ArrowRight className="h-5 w-5" />}>
                Book Free Consultation
              </Button>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── BLOG PREVIEW ───────────────────────────────────────────────────
function BlogPreview() {
  return (
    <SectionContainer id="blog-preview">
      <div className="flex items-end justify-between">
        <SectionHeading
          eyebrow="Resources"
          title="Latest from our blog"
          subtitle="Strategies, guides, and insights for real estate lead generation."
        />
        <Link to="/blog" className="hidden sm:block">
          <Button variant="ghost" iconRight={<ArrowRight className="h-4 w-4" />}>
            View all
          </Button>
        </Link>
      </div>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {BLOG_POSTS.slice(0, 3).map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </motion.div>
    </SectionContainer>
  );
}

// ─── HOME PAGE ──────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <Statistics />
      <PricingPreview />
      <OurProcess />
      <WhyChooseUs />
      <Industries />
      <FAQSection />
      <BlogPreview />
      <CTA />
    </>
  );
}
