import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function ThankYou() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-gradient-hero px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-success-bg text-success"
        >
          <CheckCircle2 className="h-12 w-12" />
        </motion.div>
        <h1 className="text-4xl font-bold text-white sm:text-5xl">Thank You!</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink-inverse/70">
          Your request has been received. One of our lead generation specialists will
          contact you within 24 hours to schedule your free consultation.
        </p>
        <div className="mt-8 flex justify-center">
          <Link to="/">
            <Button variant="gradient" size="lg" iconRight={<ArrowRight className="h-5 w-5" />}>
              Back to Home
            </Button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
