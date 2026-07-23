import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import RootLayout from '@/layouts/RootLayout';
import { ConsultationProvider } from '@/context/ConsultationContext';
import Home from '@/pages/Home';

const Services = lazy(() => import('@/pages/Services'));
const Pricing = lazy(() => import('@/pages/Pricing'));
const About = lazy(() => import('@/pages/About'));
const Contact = lazy(() => import('@/pages/Contact'));
const FAQ = lazy(() => import('@/pages/FAQ'));
const Blog = lazy(() => import('@/pages/Blog'));
const ThankYou = lazy(() => import('@/pages/ThankYou'));
const NotFound = lazy(() => import('@/pages/NotFound'));
const Payment = lazy(() => import('@/pages/Payment'));
const PrivacyPolicy = lazy(() => import('@/pages/Legal').then((m) => ({ default: m.PrivacyPolicy })));
const Terms = lazy(() => import('@/pages/Legal').then((m) => ({ default: m.Terms })));
const RefundPolicy = lazy(() => import('@/pages/Legal').then((m) => ({ default: m.RefundPolicy })));

function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ConsultationProvider>
        <Routes>
          <Route element={<RootLayout><Suspense fallback={<Loading />}><Home /></Suspense></RootLayout>} path="/" />
          <Route element={<RootLayout><Suspense fallback={<Loading />}><Services /></Suspense></RootLayout>} path="/services" />
          <Route element={<RootLayout><Suspense fallback={<Loading />}><Pricing /></Suspense></RootLayout>} path="/pricing" />
          <Route element={<RootLayout><Suspense fallback={<Loading />}><About /></Suspense></RootLayout>} path="/about" />
          <Route element={<RootLayout><Suspense fallback={<Loading />}><Contact /></Suspense></RootLayout>} path="/contact" />
          <Route element={<RootLayout><Suspense fallback={<Loading />}><FAQ /></Suspense></RootLayout>} path="/faq" />
          <Route element={<RootLayout><Suspense fallback={<Loading />}><Blog /></Suspense></RootLayout>} path="/blog" />
          <Route element={<RootLayout><Suspense fallback={<Loading />}><PrivacyPolicy /></Suspense></RootLayout>} path="/privacy-policy" />
          <Route element={<RootLayout><Suspense fallback={<Loading />}><Terms /></Suspense></RootLayout>} path="/terms" />
          <Route element={<RootLayout><Suspense fallback={<Loading />}><RefundPolicy /></Suspense></RootLayout>} path="/refund-policy" />
          <Route element={<RootLayout><Suspense fallback={<Loading />}><ThankYou /></Suspense></RootLayout>} path="/thank-you" />
          <Route element={<RootLayout><Suspense fallback={<Loading />}><Payment /></Suspense></RootLayout>} path="/payment" />
          <Route element={<RootLayout><Suspense fallback={<Loading />}><NotFound /></Suspense></RootLayout>} path="*" />
        </Routes>
        <ToastContainer position="bottom-right" autoClose={4000} hideProgressBar={false} theme="light" />
      </ConsultationProvider>
    </BrowserRouter>
  );
}
