import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Lock, Check, ShieldCheck, Apple, Chrome, Wallet } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { SectionContainer } from '@/components/ui/Card';
import { PRICING_PLANS } from '@/data/content';
import { fadeUp, staggerContainer, staggerItem } from '@/animations';

const methods = [
  { id: 'card', name: 'Credit Card', icon: CreditCard },
  { id: 'applepay', name: 'Apple Pay', icon: Apple },
  { id: 'googlepay', name: 'Google Pay', icon: Chrome },
  { id: 'paypal', name: 'PayPal', icon: Wallet },
  { id: 'stripe', name: 'Stripe', icon: Lock },
];

export default function Payment() {
  const [selected, setSelected] = useState('card');
  const [plan, setPlan] = useState('growth');

  const selectedPlan = PRICING_PLANS.find((p) => p.id === plan) || PRICING_PLANS[1];

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-hero py-20 text-white lg:py-24">
        <div className="container-page relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold sm:text-5xl">
            Checkout
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-4 text-ink-inverse/70">
            Secure payment powered by Stripe. This is a demo — no real charges will be made.
          </motion.p>
        </div>
      </section>

      <SectionContainer>
        <div className="grid gap-12 lg:grid-cols-[1fr_400px]">
          {/* Payment form */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {/* Payment method selector */}
            <h2 className="mb-4 text-lg font-bold text-ink">Select payment method</h2>
            <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {methods.map((m) => (
                <motion.button
                  key={m.id}
                  variants={staggerItem}
                  onClick={() => setSelected(m.id)}
                  className={`flex flex-col items-center gap-2 rounded-xl border p-4 transition-all ${
                    selected === m.id ? 'border-primary bg-primary-bg ring-2 ring-primary/20' : 'border-line bg-white hover:bg-hover'
                  }`}
                >
                  <m.icon className={`h-6 w-6 ${selected === m.id ? 'text-primary' : 'text-ink-muted'}`} />
                  <span className="text-xs font-medium text-ink-light">{m.name}</span>
                </motion.button>
              ))}
            </motion.div>

            {/* Card details */}
            {selected === 'card' && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-4">
                <Input label="Cardholder Name" placeholder="Jane Doe" />
                <Input label="Card Number" placeholder="4242 4242 4242 4242" icon={<CreditCard className="h-4 w-4" />} />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Expiry Date" placeholder="MM / YY" />
                  <Input label="CVC" placeholder="123" icon={<Lock className="h-4 w-4" />} />
                </div>
              </motion.div>
            )}
            {selected !== 'card' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl border border-line bg-gradient-card p-8 text-center">
                <p className="text-sm text-ink-muted">You will be redirected to {methods.find((m) => m.id === selected)?.name} to complete your payment securely.</p>
              </motion.div>
            )}

            <div className="mt-6 flex items-center gap-2 rounded-xl bg-primary-bg px-4 py-3 text-xs text-primary">
              <ShieldCheck className="h-4 w-4 flex-shrink-0" />
              Your payment information is encrypted and secure. We never store card details.
            </div>

            <Button variant="gradient" size="lg" className="mt-6 w-full">
              Pay ${selectedPlan.price}.00
            </Button>
          </motion.div>

          {/* Order summary */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-lg">
              <h2 className="mb-4 text-lg font-bold text-ink">Order Summary</h2>
              {/* Plan selector */}
              <div className="mb-4">
                <label className="mb-1.5 block text-sm font-medium text-ink-light">Plan</label>
                <select
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary/40"
                >
                  {PRICING_PLANS.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} — ${p.price}{p.period}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2 border-t border-line pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted">{selectedPlan.name} plan</span>
                  <span className="font-semibold text-ink">${selectedPlan.price}.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted">Setup fee</span>
                  <span className="font-semibold text-success">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted">Tax</span>
                  <span className="font-semibold text-ink">$0.00</span>
                </div>
              </div>
              <div className="mt-4 flex justify-between border-t border-line pt-4">
                <span className="text-base font-bold text-ink">Total</span>
                <span className="text-2xl font-bold text-ink">${selectedPlan.price}.00</span>
              </div>
              <div className="mt-4 space-y-2">
                {selectedPlan.features.slice(0, 5).map((f) => (
                  <div key={f} className="flex items-start gap-2 text-xs text-ink-light">
                    <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </SectionContainer>
    </>
  );
}
