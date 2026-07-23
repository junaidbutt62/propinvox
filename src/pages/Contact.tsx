import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Input, Select, Textarea } from '@/components/ui/Input';
import { SectionContainer } from '@/components/ui/Card';
import { COMPANY } from '@/constants';
import { fadeUp } from '@/animations';
import { motion } from 'framer-motion';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1200));
    console.log('Contact form:', data);
    toast.success('Message sent! We will respond within 24 hours.');
    reset();
  };

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-hero py-24 text-white lg:py-32">
        <div className="container-page relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold sm:text-5xl lg:text-6xl">
            Get in touch
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mx-auto mt-6 max-w-2xl text-lg text-ink-inverse/70">
            Have a question? Ready to start? Send us a message and we will respond within 24 hours.
          </motion.p>
        </div>
      </section>

      <SectionContainer>
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact info */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="text-2xl font-bold text-ink">Contact information</h2>
            <p className="mt-3 text-ink-muted">We are here to help. Reach out through any of these channels.</p>
            <div className="mt-8 space-y-5">
              {[
                { icon: Mail, label: 'Email', value: COMPANY.email },
                { icon: Phone, label: 'Phone', value: COMPANY.phone },
                { icon: MapPin, label: 'Address', value: COMPANY.address },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary-bg text-primary">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.label}</p>
                    <p className="text-sm text-ink-muted">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-2xl border border-line bg-gradient-card p-6">
              <h3 className="text-base font-bold text-ink">Business hours</h3>
              <div className="mt-3 space-y-1 text-sm text-ink-muted">
                <div className="flex justify-between"><span>Monday – Friday</span><span>8:00 AM – 8:00 PM EST</span></div>
                <div className="flex justify-between"><span>Saturday</span><span>9:00 AM – 5:00 PM EST</span></div>
                <div className="flex justify-between"><span>Sunday</span><span>Closed</span></div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-2xl border border-line bg-white p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-ink">Send us a message</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Name" placeholder="Jane Doe" error={errors.name?.message} {...register('name', { required: 'Name is required' })} />
                <Input label="Email" type="email" placeholder="jane@email.com" error={errors.email?.message} {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' } })} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Phone" placeholder="(555) 123-4567" error={errors.phone?.message} {...register('phone', { required: 'Phone is required' })} />
                <Select label="Subject" {...register('subject')}>
                  <option value="">Select a topic</option>
                  <option>General Inquiry</option>
                  <option>Sales / Pricing</option>
                  <option>Support</option>
                  <option>Partnership</option>
                </Select>
              </div>
              <Textarea label="Message" rows={5} placeholder="How can we help?" error={errors.message?.message} {...register('message', { required: 'Message is required' })} />
              <Button type="submit" loading={isSubmitting} className="w-full" size="lg" iconRight={!isSubmitting ? <Send className="h-4 w-4" /> : undefined}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </motion.div>
        </div>
      </SectionContainer>
    </>
  );
}
