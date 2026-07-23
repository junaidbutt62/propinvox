import { useState, Fragment } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';
import Button from '@/components/ui/Button';
import Accordion from '@/components/ui/Accordion';
import { SectionContainer, SectionHeading } from '@/components/ui/Card';
import { PRICING_PLANS, COMPARISON_GROUPS, FAQS } from '@/data/content';
import { staggerContainer, staggerItem, fadeUp } from '@/animations';
import { useConsultation } from '@/context/ConsultationContext';

export default function Pricing() {
  const { open } = useConsultation();
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero py-24 text-white lg:py-32">
        <div className="container-page relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold sm:text-5xl lg:text-6xl"
          >
            Pricing that scales with you
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-ink-inverse/70"
          >
            No hidden fees. No long-term contracts. Just leads that convert.
          </motion.p>
        </div>
      </section>

      {/* Pricing cards */}
      <SectionContainer id="starter">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="flex gap-6 overflow-x-auto pb-4 no-scrollbar sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4"
        >
          {PRICING_PLANS.map((plan) => {
            const badge = 'badge' in plan ? plan.badge : undefined;
            return (
            <motion.div
              key={plan.id}
              id={plan.id}
              variants={staggerItem}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className={`relative flex h-full w-[280px] flex-shrink-0 flex-col rounded-2xl border p-7 sm:w-auto sm:flex-shrink ${
                plan.highlight ? 'border-primary bg-white shadow-xl ring-2 ring-primary/20' : 'border-line bg-white shadow-soft'
              }`}
            >
              {badge && (
                <span className={`absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wide ${plan.highlight ? 'bg-gradient-primary text-white' : 'bg-accent text-white'}`}>
                  {badge}
                </span>
              )}
              <h3 className="text-xl font-bold text-ink">{plan.name}</h3>
              <p className="mt-2 text-sm text-ink-muted">{plan.tagline}</p>
              <div className="my-5 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-ink">${plan.price}</span>
                <span className="text-sm text-ink-muted">{plan.period}</span>
              </div>
              {/* Expandable features */}
              <button
                onClick={() => setExpanded(expanded === plan.id ? null : plan.id)}
                className="mb-3 flex items-center gap-1 text-xs font-semibold text-primary"
              >
                {expanded === plan.id ? 'Hide' : 'View'} full features
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded === plan.id ? 'rotate-180' : ''}`} />
              </button>
              <ul className="mb-6 flex-1 space-y-2.5">
                {(expanded === plan.id ? plan.features : plan.features.slice(0, 4)).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink-light">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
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
          })}
        </motion.div>
      </SectionContainer>

      {/* Comparison table */}
      <SectionContainer dark id="compare">
        <SectionHeading center dark eyebrow="Compare" title="Compare all plans side by side" />
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[768px] border-collapse">
            <thead>
              <tr>
                <th className="p-4 text-left text-sm font-bold text-white">Feature</th>
                {PRICING_PLANS.map((p) => (
                  <th key={p.id} className="p-4 text-center text-sm font-bold text-white">
                    {p.name}
                    <div className="mt-1 text-xs font-normal text-ink-inverse/50">${p.price}{p.period}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON_GROUPS.map((group) => (
                <Fragment key={group.group}>
                  <tr>
                    <td colSpan={5} className="bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-accent-light">
                      {group.group}
                    </td>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.feature} className="border-b border-white/5">
                      <td className="p-4 text-sm text-ink-inverse/70">{row.feature}</td>
                      {row.values.map((val, i) => (
                        <td key={i} className="p-4 text-center text-sm text-ink-inverse/70">
                          {typeof val === 'boolean' ? (
                            val ? <Check className="mx-auto h-4 w-4 text-primary" /> : <span className="text-ink-inverse/20">—</span>
                          ) : (
                            val
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </SectionContainer>

      {/* FAQ */}
      <SectionContainer id="faq">
        <SectionHeading center eyebrow="Pricing FAQ" title="Common pricing questions" />
        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion items={[...FAQS]} />
        </div>
      </SectionContainer>
    </>
  );
}
