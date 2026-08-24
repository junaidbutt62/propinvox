export const NAV_ITEMS = [
  {
    label: 'Services',
    to: '/services',
    mega: [
      { title: 'Lead Generation', items: [
        { label: 'Buyer Lead Generation', to: '/services#buyer-leads' },
        { label: 'Seller Lead Generation', to: '/services#seller-leads' },
        { label: 'Lead Verification', to: '/services#verification' },
      ]},
      { title: 'Outreach', items: [
        { label: 'Cold Calling', to: '/services#cold-calling' },
        { label: 'Appointment Setting', to: '/services#appointment-setting' },
        { label: 'Email Outreach', to: '/services#email-outreach' },
      ]},
      { title: 'Growth Tools', items: [
        { label: 'CRM Integration', to: '/services#crm-integration' },
        { label: 'Analytics & Reporting', to: '/services#analytics' },
        { label: 'Book a Consultation', to: '/consultation' },
      ]},
    ],
  },
  {
    label: 'Pricing',
    to: '/pricing',
    mega: [
      { title: 'Plans', items: [
        { label: 'Starter — $389', to: '/pricing#starter' },
        { label: 'Growth — $589', to: '/pricing#growth' },
        { label: 'Premium — $889', to: '/pricing#premium' },
        { label: 'Annual — $1,089', to: '/pricing#annual' },
      ]},
      { title: 'Compare', items: [
        { label: 'Compare All Plans', to: '/pricing#compare' },
        { label: 'FAQ', to: '/pricing#faq' },
      ]},
    ],
  },
  {
    label: 'About',
    to: '/about',
    mega: [
      { title: 'Company', items: [
        { label: 'Our Mission', to: '/about#mission' },
        { label: 'Our Process', to: '/about#process' },
        { label: 'Why Choose Us', to: '/about#why-us' },
      ]},
      { title: 'More', items: [
        { label: 'Our Team', to: '/about#team' },
        { label: 'Careers', to: '/about#careers' },
        { label: 'Contact', to: '/contact' },
      ]},
    ],
  },
  {
    label: 'Resources',
    to: '/blog',
    mega: [
      { title: 'Learn', items: [
        { label: 'Blog', to: '/blog' },
        { label: 'Case Studies', to: '/blog#case-studies' },
        { label: 'Guides', to: '/blog#guides' },
      ]},
      { title: 'Support', items: [
        { label: 'FAQs', to: '/faq' },
        { label: 'Support', to: '/contact' },
      ]},
      { title: 'Legal', items: [
        { label: 'Privacy Policy', to: '/privacy-policy' },
        { label: 'Terms of Service', to: '/terms' },
        { label: 'Refund Policy', to: '/refund-policy' },
      ]},
    ],
  },
] as const;

export const COMPANY = {
  name: 'We Work Solutions',
  tagline: 'Premium Lead Generation for Real Estate Professionals',
  email: 'Support.weworksolutions@gmail.com',
  phone: '224-579-8177',
  address: '1209 Orange St, Wilmington, DE 19801',
  socials: {
    linkedin: '#',
    twitter: '#',
    instagram: '#',
    facebook: '#',
  },
};

export const ROUTES = {
  home: '/',
  services: '/services',
  pricing: '/pricing',
  about: '/about',
  contact: '/contact',
  faq: '/faq',
  blog: '/blog',
  privacy: '/privacy-policy',
  terms: '/terms',
  refund: '/refund-policy',
  thankYou: '/thank-you',
  payment: '/payment',
  consultation: '/consultation',
  notFound: '*',
} as const;
