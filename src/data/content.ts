import { TrendingUp, Phone, CalendarCheck, ShieldCheck, Database, BarChart3, Mail, Users } from 'lucide-react';

export const SERVICES = [
  {
    id: 'buyer-leads',
    icon: TrendingUp,
    title: 'Buyer Lead Generation',
    description: 'We source, qualify, and deliver high-intent buyer leads so your pipeline stays full of motivated prospects ready to make a move.',
    features: ['Intent-qualified prospects', 'Exclusive — never shared', 'Real-time delivery'],
  },
  {
    id: 'seller-leads',
    icon: Users,
    title: 'Seller Lead Generation',
    description: 'Connect with homeowners thinking about selling. We identify motivated sellers before they hit the market.',
    features: ['Pre-market seller signals', 'Property & equity data', 'Direct dial numbers'],
  },
  {
    id: 'cold-calling',
    icon: Phone,
    title: 'Cold Calling',
    description: 'Our trained calling team turns cold lists into warm conversations and booked appointments on your behalf.',
    features: ['US-based callers', 'Custom scripts', 'Call recordings included'],
  },
  {
    id: 'appointment-setting',
    icon: CalendarCheck,
    title: 'Appointment Setting',
    description: 'We handle the back-and-forth so your calendar fills with confirmed meetings that actually show up.',
    features: ['Double-confirmed bookings', 'Calendar sync', 'No-show reminders'],
  },
  {
    id: 'verification',
    icon: ShieldCheck,
    title: 'Lead Verification',
    description: 'Every lead is scrubbed, verified, and validated before it reaches you — bad numbers and duplicates removed.',
    features: ['Phone & email validation', 'Duplicate removal', ' DNC compliance check'],
  },
  {
    id: 'crm-integration',
    icon: Database,
    title: 'CRM Integration',
    description: 'Leads flow directly into your CRM with full context — no manual entry, no lost follow-ups.',
    features: ['Salesforce, HubSpot, KVCore', 'Custom field mapping', 'Instant webhook delivery'],
  },
  {
    id: 'email-outreach',
    icon: Mail,
    title: 'Email Outreach',
    description: 'Automated, personalized email sequences that nurture cold leads into booked calls.',
    features: ['Domain-warmed sending', 'AI personalization', 'Reply tracking'],
  },
  {
    id: 'analytics',
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description: 'Track every lead, call, and conversion with a real-time dashboard built for revenue teams.',
    features: ['Live conversion metrics', 'Source attribution', 'Weekly performance reports'],
  },
] as const;

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 389,
    period: '/mo',
    tagline: 'For solo agents testing the waters',
    highlight: false,
    features: [
      '150 verified leads / month',
      'Buyer lead generation',
      'Email outreach sequences',
      'Basic CRM integration',
      'Weekly performance report',
      'Email support',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 589,
    period: '/mo',
    tagline: 'For growing teams scaling outreach',
    highlight: true,
    badge: 'Most Popular',
    features: [
      '350 verified leads / month',
      'Buyer + Seller lead generation',
      'Cold calling (20 hrs / mo)',
      'Appointment setting included',
      'Full CRM integration',
      'Real-time analytics dashboard',
      'Priority support',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 889,
    period: '/mo',
    tagline: 'For top producers maximizing pipeline',
    highlight: false,
    features: [
      '750 verified leads / month',
      'All lead types included',
      'Cold calling (50 hrs / mo)',
      'Dedicated appointment setter',
      'Custom CRM workflows',
      'Advanced analytics + attribution',
      'Dedicated account manager',
      'Monthly strategy call',
    ],
  },
  {
    id: 'annual',
    name: 'Annual',
    price: 1089,
    period: '/mo',
    tagline: 'Best value — billed annually',
    highlight: false,
    badge: 'Save 15%',
    features: [
      'Everything in Premium',
      '1,000 verified leads / month',
      'Unlimited cold calling hours',
      'Full team seats included',
      'White-glove onboarding',
      'Quarterly business review',
      'Custom integrations',
      '24/7 priority support',
    ],
  },
] as const;

export const COMPARISON_GROUPS = [
  {
    group: 'Lead Generation',
    rows: [
      { feature: 'Monthly lead volume', values: ['150', '350', '750', '1,000'] },
      { feature: 'Buyer leads', values: [true, true, true, true] },
      { feature: 'Seller leads', values: [false, true, true, true] },
      { feature: 'Lead verification', values: [true, true, true, true] },
      { feature: 'Exclusive leads', values: [true, true, true, true] },
    ],
  },
  {
    group: 'Outreach',
    rows: [
      { feature: 'Email outreach', values: [true, true, true, true] },
      { feature: 'Cold calling hours', values: ['—', '20 hrs', '50 hrs', 'Unlimited'] },
      { feature: 'Appointment setting', values: [false, true, true, true] },
      { feature: 'Dedicated setter', values: [false, false, true, true] },
    ],
  },
  {
    group: 'Tools & Support',
    rows: [
      { feature: 'CRM integration', values: ['Basic', 'Full', 'Full', 'Custom'] },
      { feature: 'Analytics dashboard', values: ['Weekly', 'Real-time', 'Advanced', 'Advanced'] },
      { feature: 'Account manager', values: [false, false, true, true] },
      { feature: 'Support level', values: ['Email', 'Priority', 'Priority', '24/7'] },
    ],
  },
] as const;

export const STATS = [
  { value: 2.4, suffix: 'M+', label: 'Leads delivered' },
  { value: 1850, suffix: '+', label: 'Realtors served' },
  { value: 47, suffix: '%', label: 'Avg. conversion lift' },
  { value: 98, suffix: '%', label: 'Client retention' },
] as const;

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery & Strategy',
    description: 'We learn your market, ideal client profile, and goals to build a lead engine tailored to your business.',
  },
  {
    number: '02',
    title: 'Lead Sourcing',
    description: 'Our team sources high-intent prospects from multiple channels using proprietary data and intent signals.',
  },
  {
    number: '03',
    title: 'Qualification & Outreach',
    description: 'Every lead is verified, then nurtured through cold calling and email sequences until they are sales-ready.',
  },
  {
    number: '04',
    title: 'Delivery & Optimization',
    description: 'Qualified leads flow into your CRM in real time. We continuously optimize based on conversion data.',
  },
] as const;

export const INDUSTRIES = [
  { name: 'Residential Real Estate', description: 'Single-family homes, condos, and townhomes.', icon: 'home' },
  { name: 'Commercial Real Estate', description: 'Office, retail, and industrial properties.', icon: 'building' },
  { name: 'Luxury Properties', description: 'High-value and luxury market specialists.', icon: 'gem' },
  { name: 'New Construction', description: 'Builders and new development sales teams.', icon: 'hammer' },
  { name: 'Property Management', description: 'Rental and property management firms.', icon: 'key' },
  { name: 'Mortgage & Lending', description: 'Loan officers and mortgage brokers.', icon: 'landmark' },
] as const;

export const FAQS = [
  {
    q: 'Are leads exclusive or shared?',
    a: 'Every lead we deliver is 100% exclusive to you. We never share or resell leads between clients, so you never compete with another agent for the same prospect.',
  },
  {
    q: 'How fast do leads get delivered?',
    a: 'Leads are delivered in real time via direct CRM integration or webhook. Most clients see new leads appear within seconds of qualification.',
  },
  {
    q: 'Which CRMs do you integrate with?',
    a: 'We support Salesforce, HubSpot, KVCore, Follow Up Boss, LionDesk, and most major CRMs. We also offer custom integrations on Premium and Annual plans.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. Monthly plans are month-to-month with no long-term contract. Annual plans are billed upfront and include a 30-day money-back guarantee.',
  },
  {
    q: 'Do you guarantee a certain number of leads?',
    a: 'Each plan includes a target lead volume. If we ever under-deliver in a given month, we extend your billing cycle at no cost until the target is met.',
  },
  {
    q: 'What makes your leads higher quality?',
    a: 'Every lead passes through our 3-step verification: phone and email validation, intent scoring, and manual review by our quality team before delivery.',
  },
] as const;

export const BLOG_POSTS = [
  {
    id: '1',
    slug: 'real-estate-lead-gen-2025',
    title: 'The State of Real Estate Lead Generation in 2025',
    excerpt: 'What is working right now for top-producing agents — and what is quietly dying.',
    category: 'Industry Insights',
    date: 'Jul 10, 2025',
    readTime: '8 min read',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '2',
    slug: 'cold-calling-scripts',
    title: '7 Cold Calling Scripts That Actually Book Appointments',
    excerpt: 'Battle-tested scripts our calling team uses to turn cold lists into booked meetings.',
    category: 'Guides',
    date: 'Jul 3, 2025',
    readTime: '6 min read',
    image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '3',
    slug: 'seller-leads-pre-market',
    title: 'How to Find Seller Leads Before They Hit the Market',
    excerpt: 'The intent signals and data sources that reveal motivated sellers early.',
    category: 'Case Studies',
    date: 'Jun 26, 2025',
    readTime: '10 min read',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '4',
    slug: 'crm-integration-guide',
    title: 'The Complete Guide to CRM Integration for Lead Gen',
    excerpt: 'How to connect your lead engine to your CRM without losing data or follow-ups.',
    category: 'Guides',
    date: 'Jun 19, 2025',
    readTime: '12 min read',
    image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '5',
    slug: 'email-outreach-automation',
    title: 'Email Outreach Automation: From Cold to Booked',
    excerpt: 'How to build automated email sequences that nurture cold leads into calls.',
    category: 'Guides',
    date: 'Jun 12, 2025',
    readTime: '7 min read',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '6',
    slug: 'lead-verification-process',
    title: 'Inside Our 3-Step Lead Verification Process',
    excerpt: 'A look behind the curtain at how we scrub, validate, and score every lead.',
    category: 'Industry Insights',
    date: 'Jun 5, 2025',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
] as const;

export const PAYMENT_METHODS = [
  { id: 'card', name: 'Credit / Debit Card', icon: 'creditCard' },
  { id: 'applepay', name: 'Apple Pay', icon: 'apple' },
  { id: 'googlepay', name: 'Google Pay', icon: 'google' },
  { id: 'paypal', name: 'PayPal', icon: 'paypal' },
  { id: 'stripe', name: 'Stripe', icon: 'stripe' },
] as const;
