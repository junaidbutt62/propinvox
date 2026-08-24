import { motion } from 'framer-motion';
import { Target, Eye, Heart, ShieldCheck, Zap, Users, TrendingUp, Award } from 'lucide-react';
import Button from '@/components/ui/Button';
import { SectionContainer, SectionHeading } from '@/components/ui/Card';
import Timeline from '@/components/ui/Timeline';
import Testimonials from '@/components/ui/Testimonials';
import { PROCESS_STEPS } from '@/data/content';
import { staggerContainer, staggerItem, fadeUp } from '@/animations';
import { useConsultation } from '@/context/ConsultationContext';

export default function About() {
  const { open } = useConsultation();
  const values = [
    { icon: ShieldCheck, title: 'Integrity', desc: 'We never share leads. We never cut corners. Our results are real.' },
    { icon: Zap, title: 'Speed', desc: 'Leads delivered in real time. No delays, no waiting, no excuses.' },
    { icon: Heart, title: 'Partnership', desc: 'Your success is our success. We win when you close deals.' },
    { icon: TrendingUp, title: 'Results', desc: 'Every decision is driven by one metric: your ROI.' },
  ];
  const team = [
    { name: 'Sarah Chen', role: 'Founder & CEO', initials: 'SC' },
    { name: 'Marcus Reed', role: 'VP of Operations', initials: 'MR' },
    { name: 'Priya Patel', role: 'Head of Strategy', initials: 'PP' },
    { name: 'James Okafor', role: 'Director of Sales', initials: 'JO' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero py-24 text-white lg:py-32">
        <div className="container-page relative z-10 max-w-3xl text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold sm:text-5xl lg:text-6xl">
            We are We Work Solutions
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-6 text-lg text-ink-inverse/70">
            A team of data scientists, callers, and strategists obsessed with one thing:
            filling your pipeline with leads that actually convert.
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <SectionContainer id="mission">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <span className="mb-3 inline-block rounded-full bg-primary-bg px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">Our Mission</span>
            <h2 className="text-3xl font-bold text-ink sm:text-4xl">Make great leads accessible to every real estate professional</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              We started We Work Solutions after watching too many talented agents burn out chasing
              bad leads from overpriced marketplaces. We knew there was a better way — one built
              on data, verification, and genuine partnership.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              Today, we deliver over 2.4 million leads per year to real estate professionals
              across the country. And we are just getting started.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Target, label: '2.4M+ leads delivered' },
                { icon: Users, label: '1,850+ realtors served' },
                { icon: Award, label: '98% retention rate' },
                { icon: TrendingUp, label: '47% avg. conversion lift' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-line bg-white p-6 shadow-soft">
                  <stat.icon className="mb-3 h-8 w-8 text-primary" />
                  <p className="text-sm font-semibold text-ink">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </SectionContainer>

      {/* Process */}
      <SectionContainer dark id="process">
        <SectionHeading center dark eyebrow="Our Process" title="How we turn data into deals" />
        <div className="mt-16"><Timeline items={PROCESS_STEPS} /></div>
      </SectionContainer>

      {/* Values / Why Choose Us */}
      <SectionContainer id="why-us">
        <SectionHeading center eyebrow="Why Choose Us" title="Values that drive everything we do" />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <motion.div key={v.title} variants={staggerItem} whileHover={{ y: -4 }} transition={{ duration: 0.25 }} className="rounded-2xl border border-line bg-white p-7 shadow-soft">
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-bg text-primary"><v.icon className="h-6 w-6" /></span>
              <h3 className="mb-2 text-lg font-bold text-ink">{v.title}</h3>
              <p className="text-sm leading-relaxed text-ink-muted">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </SectionContainer>

      {/* Team */}
      <SectionContainer dark id="team">
        <SectionHeading center dark eyebrow="Our Team" title="The people behind your pipeline" />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <motion.div key={member.name} variants={staggerItem} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-primary text-2xl font-bold text-white">
                {member.initials}
              </div>
              <h3 className="text-lg font-bold text-white">{member.name}</h3>
              <p className="mt-1 text-sm text-primary">{member.role}</p>
            </motion.div>
          ))}
        </motion.div>
      </SectionContainer>

      {/* Testimonials */}
      <SectionContainer>
        <Testimonials />
      </SectionContainer>

      {/* Careers */}
      <SectionContainer dark id="careers">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading center dark title="Join our team" subtitle="We are always looking for talented callers, strategists, and data nerds who love lead gen." />
          <div className="mt-8 flex justify-center">
            <Button size="lg" variant="gradient" onClick={() => open()}>Get in Touch</Button>
          </div>
        </div>
      </SectionContainer>
    </>
  );
}
