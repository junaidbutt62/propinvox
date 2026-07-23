import { motion } from 'framer-motion';
import { SectionContainer } from '@/components/ui/Card';
import { COMPANY } from '@/constants';

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  sections: { heading: string; body: string[] }[];
}

function LegalPage({ title, lastUpdated, sections }: LegalPageProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-hero py-24 text-white lg:py-32">
        <div className="container-page relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold sm:text-5xl lg:text-6xl">
            {title}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-4 text-sm text-ink-inverse/50">
            Last updated: {lastUpdated}
          </motion.p>
        </div>
      </section>
      <SectionContainer>
        <div className="mx-auto max-w-3xl space-y-10">
          {sections.map((section, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <h2 className="mb-3 text-xl font-bold text-ink">{section.heading}</h2>
              {section.body.map((p, j) => (
                <p key={j} className="mb-3 text-sm leading-relaxed text-ink-muted">{p}</p>
              ))}
            </motion.div>
          ))}
          <div className="rounded-2xl border border-line bg-gradient-card p-6">
            <p className="text-sm text-ink-muted">
              Questions about this policy? Email us at{' '}
              <a href={`mailto:${COMPANY.email}`} className="font-semibold text-primary">{COMPANY.email}</a>
            </p>
          </div>
        </div>
      </SectionContainer>
    </>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="July 1, 2025"
      sections={[
        { heading: '1. Introduction', body: [
          `${COMPANY.name} ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and share your personal information.`,
          'By using our services, you agree to the collection and use of information in accordance with this policy.',
        ]},
        { heading: '2. Information We Collect', body: [
          'We collect information you provide directly to us, such as your name, email address, phone number, company name, and any other details you share when filling out forms or communicating with us.',
          'We also automatically collect certain data when you visit our website, including IP address, browser type, device information, and usage data through cookies and similar technologies.',
        ]},
        { heading: '3. How We Use Your Information', body: [
          'We use your information to provide and improve our services, communicate with you, process transactions, send marketing communications (with your consent), and comply with legal obligations.',
          'We do not sell your personal information to third parties under any circumstances.',
        ]},
        { heading: '4. Data Security', body: [
          'We implement industry-standard security measures including encryption, access controls, and regular security audits to protect your data.',
          'However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.',
        ]},
        { heading: '5. Your Rights', body: [
          'You have the right to access, correct, or delete your personal data. You may also opt out of marketing communications at any time.',
          'To exercise these rights, contact us at the email provided below.',
        ]},
        { heading: '6. Cookies', body: [
          'We use cookies to enhance your browsing experience, analyze traffic, and personalize content. You can control cookies through your browser settings.',
        ]},
      ]}
    />
  );
}

export function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      lastUpdated="July 1, 2025"
      sections={[
        { heading: '1. Acceptance of Terms', body: [
          `By accessing and using ${COMPANY.name}'s services, you accept and agree to be bound by these Terms of Service. If you do not agree, please do not use our services.`,
        ]},
        { heading: '2. Services', body: [
          `${COMPANY.name} provides lead generation, cold calling, appointment setting, and related services for real estate professionals.`,
          'We reserve the right to modify or discontinue any service at any time with reasonable notice.',
        ]},
        { heading: '3. Subscriptions and Billing', body: [
          'Subscription plans are billed monthly or annually depending on your selected plan. Monthly plans can be cancelled at any time with 30 days notice.',
          'Annual plans are billed upfront and include a 30-day money-back guarantee. After 30 days, annual plans are non-refundable.',
        ]},
        { heading: '4. Lead Guarantees', body: [
          'While we strive to deliver the target lead volume for each plan, lead generation is not an exact science. If we under-deliver in a given month, we will extend your billing cycle at no cost until the target is met.',
          'We do not guarantee that leads will result in closed transactions.',
        ]},
        { heading: '5. Acceptable Use', body: [
          'You agree not to use our services for any unlawful purpose, to violate any laws, or to engage in any conduct that restricts or inhibits others from using our services.',
        ]},
        { heading: '6. Limitation of Liability', body: [
          `${COMPANY.name} shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services.`,
          'Our total liability shall not exceed the amount you have paid us in the 30 days preceding any claim.',
        ]},
      ]}
    />
  );
}

export function RefundPolicy() {
  return (
    <LegalPage
      title="Refund Policy"
      lastUpdated="July 1, 2025"
      sections={[
        { heading: '1. 30-Day Money-Back Guarantee', body: [
          `We stand behind our services. If you are not satisfied within the first 30 days of your subscription, ${COMPANY.name} will issue a full refund — no questions asked.`,
          'This guarantee applies to all plans, both monthly and annual.',
        ]},
        { heading: '2. Monthly Plans', body: [
          'Monthly subscriptions can be cancelled at any time. Cancellation takes effect at the end of the current billing cycle. You will not be charged for the following cycle.',
          'Refunds for monthly plans after the 30-day guarantee period are issued at our discretion on a case-by-case basis.',
        ]},
        { heading: '3. Annual Plans', body: [
          'Annual plans are fully refundable within the first 30 days. After 30 days, annual subscriptions are non-refundable, but you may cancel to prevent renewal.',
        ]},
        { heading: '4. Lead Volume Guarantee', body: [
          'If we fail to deliver the target lead volume for your plan in any given month, we will extend your subscription at no cost until the target is met.',
          'This is not a monetary refund but a service extension.',
        ]},
        { heading: '5. How to Request a Refund', body: [
          `To request a refund, email us at ${COMPANY.email} with your account details and reason for the request. Refunds are processed within 5-7 business days.`,
        ]},
      ]}
    />
  );
}
