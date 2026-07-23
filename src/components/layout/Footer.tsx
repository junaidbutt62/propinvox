import { Link } from 'react-router-dom';
import { Sparkles, Linkedin, Twitter, Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { COMPANY, ROUTES } from '@/constants';

const footerLinks = {
  Services: [
    { label: 'Buyer Lead Generation', to: '/services#buyer-leads' },
    { label: 'Seller Lead Generation', to: '/services#seller-leads' },
    { label: 'Cold Calling', to: '/services#cold-calling' },
    { label: 'Appointment Setting', to: '/services#appointment-setting' },
    { label: 'CRM Integration', to: '/services#crm-integration' },
  ],
  Company: [
    { label: 'About Us', to: ROUTES.about },
    { label: 'Our Process', to: '/about#process' },
    { label: 'Careers', to: '/about#careers' },
    { label: 'Contact', to: ROUTES.contact },
    { label: 'Blog', to: ROUTES.blog },
  ],
  Resources: [
    { label: 'Pricing', to: ROUTES.pricing },
    { label: 'FAQ', to: ROUTES.faq },
    { label: 'Case Studies', to: '/blog#case-studies' },
    { label: 'Guides', to: '/blog#guides' },
    { label: 'Support', to: ROUTES.contact },
  ],
  Legal: [
    { label: 'Privacy Policy', to: ROUTES.privacy },
    { label: 'Terms of Service', to: ROUTES.terms },
    { label: 'Refund Policy', to: ROUTES.refund },
  ],
};

const socials = [
  { icon: Linkedin, href: COMPANY.socials.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: COMPANY.socials.twitter, label: 'Twitter' },
  { icon: Instagram, href: COMPANY.socials.instagram, label: 'Instagram' },
  { icon: Facebook, href: COMPANY.socials.facebook, label: 'Facebook' },
];

export default function Footer() {
  return (
    <footer className="bg-surface-dark text-ink-inverse">
      {/* Newsletter strip */}
      <div className="border-b border-white/10">
        <div className="container-page py-12">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="max-w-md text-center lg:text-left">
              <h3 className="text-2xl font-bold text-white">Stay ahead of the market</h3>
              <p className="mt-2 text-sm text-ink-inverse/60">
                Get weekly insights on lead generation strategies for real estate professionals.
              </p>
            </div>
            <form
              className="flex w-full max-w-md gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-ink-inverse/40 focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <button
                type="submit"
                className="rounded-xl bg-gradient-primary px-6 py-3 text-sm font-semibold text-white shadow-primary transition-transform hover:-translate-y-0.5"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-page py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary text-white">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="text-xl font-bold text-white">{COMPANY.name}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-inverse/60">
              {COMPANY.tagline}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-ink-inverse/60 transition-all hover:bg-primary hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-ink-inverse/60 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact info */}
        <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
          <div className="flex items-center gap-3 text-sm text-ink-inverse/60">
            <Mail className="h-4 w-4 text-primary" />
            {COMPANY.email}
          </div>
          <div className="flex items-center gap-3 text-sm text-ink-inverse/60">
            <Phone className="h-4 w-4 text-primary" />
            {COMPANY.phone}
          </div>
          <div className="flex items-center gap-3 text-sm text-ink-inverse/60">
            <MapPin className="h-4 w-4 text-primary" />
            {COMPANY.address}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-ink-inverse/50">
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to={ROUTES.privacy} className="text-xs text-ink-inverse/50 hover:text-primary">Privacy</Link>
            <Link to={ROUTES.terms} className="text-xs text-ink-inverse/50 hover:text-primary">Terms</Link>
            <Link to={ROUTES.refund} className="text-xs text-ink-inverse/50 hover:text-primary">Refunds</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
