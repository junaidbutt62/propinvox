import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home as HomeIcon, ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-hero px-4">
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-primary/15 blur-[100px]"
      />
      <div className="relative z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-8xl font-bold text-gradient sm:text-9xl"
        >
          404
        </motion.h1>
        <p className="mt-4 text-2xl font-semibold text-white">Page not found</p>
        <p className="mx-auto mt-3 max-w-md text-ink-inverse/60">
          The page you are looking for might have been moved or no longer exists.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/">
            <Button variant="gradient" size="lg" icon={<HomeIcon className="h-5 w-5" />}>
              Go Home
            </Button>
          </Link>
          <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10" icon={<ArrowLeft className="h-5 w-5" />} onClick={() => window.history.back()}>
            Go Back
          </Button>
        </div>
      </div>
    </section>
  );
}
