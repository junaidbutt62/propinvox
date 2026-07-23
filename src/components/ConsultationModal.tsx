import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { Input, Select, Textarea } from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useConsultation } from '@/context/ConsultationContext';
import { PRICING_PLANS } from '@/data/content';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  state: string;
  plan: string;
  message: string;
}

const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY',
];

export default function ConsultationModal() {
  const { isOpen, preselectedPlan, close } = useConsultation();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  useEffect(() => {
    if (isOpen && preselectedPlan) {
      setValue('plan', preselectedPlan);
    }
  }, [isOpen, preselectedPlan, setValue]);

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
      reset();
    }
  }, [isOpen, reset]);

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1200));
    console.log('Consultation request:', data);
    setSubmitted(true);
    toast.success('Consultation request submitted! We will be in touch within 24 hours.');
  };

  return (
    <Modal isOpen={isOpen} onClose={close} title="Book a Free Consultation" maxWidth="max-w-xl">
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center px-6 py-16 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
            className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-success-bg text-success"
          >
            <CheckCircle2 className="h-10 w-10" />
          </motion.div>
          <h3 className="text-2xl font-bold text-ink">Request Received!</h3>
          <p className="mt-2 max-w-sm text-sm text-ink-muted">
            Thank you for reaching out. One of our lead generation specialists will contact you
            within 24 hours to schedule your free consultation.
          </p>
          <Button variant="outline" className="mt-6" onClick={close}>
            Close
          </Button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Full Name"
              placeholder="Jane Doe"
              error={errors.name?.message}
              {...register('name', { required: 'Name is required' })}
            />
            <Input
              label="Email"
              type="email"
              placeholder="jane@company.com"
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
              })}
            />
            <Input
              label="Phone"
              placeholder="(555) 123-4567"
              error={errors.phone?.message}
              {...register('phone', { required: 'Phone is required' })}
            />
            <Input
              label="Company"
              placeholder="Your Real Estate Co."
              error={errors.company?.message}
              {...register('company')}
            />
            <Select
              label="State"
              error={errors.state?.message}
              {...register('state', { required: 'State is required' })}
            >
              <option value="">Select state</option>
              {US_STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </Select>
            <Select label="Plan of Interest" {...register('plan')}>
              <option value="">No preference</option>
              {PRICING_PLANS.map((p) => (
                <option key={p.id} value={p.name}>{p.name} — ${p.price}/mo</option>
              ))}
            </Select>
          </div>
          <Textarea
            label="Message"
            rows={3}
            placeholder="Tell us about your goals..."
            {...register('message')}
          />
          <div className="flex items-center gap-2 rounded-xl bg-primary-bg px-4 py-3 text-xs text-primary">
            <Sparkles className="h-4 w-4 flex-shrink-0" />
            Free 30-minute strategy call. No commitment required.
          </div>
          <Button type="submit" loading={isSubmitting} className="w-full" size="lg">
            {isSubmitting ? 'Submitting...' : 'Submit Request'}
          </Button>
        </form>
      )}
    </Modal>
  );
}
