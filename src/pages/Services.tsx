import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import { SectionContainer, SectionHeading } from '@/components/ui/Card';
import { FeatureCard } from '@/components/ui/PricingCard';
import { SERVICES } from '@/data/content';
import { staggerContainer } from '@/animations';
import { useConsultation } from '@/context/ConsultationContext';

export default function Services() {
  const { open } = useConsultation();
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero py-24 text-white lg:py-32">
        <div className="absolute inset-0">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-primary/15 blur-[100px]" />
        </div>
        <div className="container-page relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-accent-light backdrop-blur"
          >
            Our Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
          >
            A full-stack lead generation engine
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-ink-inverse/70"
          >
            From sourcing to delivery, we handle every step of the lead lifecycle so your
            sales team can focus on what they do best — closing.
          </motion.p>
        </div>
      </section>

      {/* Services grid */}
      <SectionContainer>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((s) => (
            <FeatureCard key={s.id} icon={s.icon} title={s.title} description={s.description} features={s.features} />
          ))}
        </motion.div>
      </SectionContainer>

      {/* CTA */}
      <SectionContainer dark>
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            center
            dark
            title="Not sure which services you need?"
            subtitle="Book a free consultation and we will build a custom lead generation plan for your business."
          />
          <div className="mt-8 flex justify-center">
            <Button size="lg" variant="gradient" onClick={() => open()} iconRight={<ArrowRight className="h-5 w-5" />}>
              Book Free Consultation
            </Button>
          </div>
        </div>
      </SectionContainer>
    </>
  );
}
