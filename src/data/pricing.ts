/**
 * Pricing data types and placeholder data
 * Used for Pricing page and Pricing Preview section
 */

/**
 * Pricing data types and placeholder data
 * Used for Pricing page and Pricing Preview section
 */

/** Billing period options */

export type BillingPeriod = 'monthly' | 'annual';

/** Pricing tier types */
export type TierType = 'starter' | 'pro' | 'enterprise';

import { ROUTES } from '../config/paths';

/** Individual pricing tier */
export interface PricingTier {
  id: string;
  type: TierType;
  name: string;
  description: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  annualDiscountPercent: number;
  isPopular: boolean;
  cta: {
    text: string;
    href: string;
    variant: 'primary' | 'secondary';
  };
  features: PricingFeature[];
  limits: TierLimits;
}

/** Feature with availability status */
export interface PricingFeature {
  name: string;
  description?: string;
  included: boolean;
  highlight?: boolean;
}

/** Usage limits for a tier */
export interface TierLimits {
  users: number | string;
  storage: string;
  projects: number | string;
  apiCalls: string;
  support: string;
}

/** Enterprise feature highlight */
export interface EnterpriseFeature {
  icon: string;
  title: string;
  description: string;
}

// ============================================
// Placeholder Data
// ============================================

/** Pricing tiers configuration */
export const pricingTiers: PricingTier[] = [
  {
    id: 'proyek-baru',
    type: 'pro',
    name: 'Proyek Baru',
    description: 'Pembangunan sistem dari analisis arsitektur hingga deployment produksi.',
    monthlyPrice: null,
    annualPrice: null,
    annualDiscountPercent: 0,
    isPopular: true,
    cta: { text: 'Diskusikan Kebutuhan', href: 'https://wa.me/62816658056', variant: 'primary' },
    features: [
      { name: 'Analisis kebutuhan & arsitektur', included: true },
      { name: 'Pengembangan dan pengujian', included: true },
      { name: 'Deployment produksi & serah terima', included: true },
    ],
    limits: { users: '-', storage: '-', projects: '-', apiCalls: '-', support: 'WhatsApp' },
  },
  {
    id: 'audit-perbaikan',
    type: 'starter',
    name: 'Audit & Perbaikan',
    description: 'Pemeriksaan dan perbaikan sistem yang sudah berjalan agar kembali andal.',
    monthlyPrice: null,
    annualPrice: null,
    annualDiscountPercent: 0,
    isPopular: false,
    cta: { text: 'Diskusikan Kebutuhan', href: 'https://wa.me/62816658056', variant: 'secondary' },
    features: [
      { name: 'Audit infrastruktur & keamanan', included: true },
      { name: 'Perbaikan temuan prioritas', included: true },
      { name: 'Rekomendasi tindak lanjut', included: true },
    ],
    limits: { users: '-', storage: '-', projects: '-', apiCalls: '-', support: 'WhatsApp' },
  },
  {
    id: 'pemeliharaan',
    type: 'enterprise',
    name: 'Pemeliharaan Operasional',
    description: 'Perjanjian pemeliharaan jangka panjang (SLA) untuk sistem produksi Anda.',
    monthlyPrice: null,
    annualPrice: null,
    annualDiscountPercent: 0,
    isPopular: false,
    cta: { text: 'Diskusikan Kebutuhan', href: 'https://wa.me/62816658056', variant: 'secondary' },
    features: [
      { name: 'Pemantauan dan penanganan insiden', included: true },
      { name: 'Pembaruan dan penambalan berkala', included: true },
      { name: 'Dukungan operasional berkelanjutan', included: true },
    ],
    limits: { users: '-', storage: '-', projects: '-', apiCalls: '-', support: 'WhatsApp' },
  },
];

/** Enterprise features highlights */
export const enterpriseFeatures: EnterpriseFeature[] = [
  {
    icon: 'Shield',
    title: 'Advanced Security',
    description:
      'Custom security policies, SSO with any SAML 2.0 provider, and advanced audit logging.',
  },
  {
    icon: 'Headphones',
    title: 'Dedicated Support',
    description: '24/7 phone support with a dedicated account manager and priority response times.',
  },
  {
    icon: 'Settings',
    title: 'Custom Deployment',
    description: 'Private cloud deployment options with custom infrastructure configurations.',
  },
  {
    icon: 'FileText',
    title: 'Custom Contracts',
    description: 'Flexible billing terms, custom SLAs, and procurement-friendly contracts.',
  },
];

/** Feature comparison table data */
export const comparisonFeatures = [
  {
    category: 'Features',
    items: [
      { name: 'Team members', starter: '5', pro: '25', enterprise: 'Unlimited' },
      { name: 'Storage', starter: '10 GB', pro: '100 GB', enterprise: 'Unlimited' },
      { name: 'Projects', starter: 'Unlimited', pro: 'Unlimited', enterprise: 'Unlimited' },
      { name: 'API calls/month', starter: '1,000', pro: '50,000', enterprise: 'Unlimited' },
    ],
  },
  {
    category: 'Support',
    items: [
      { name: 'Email support', starter: true, pro: true, enterprise: true },
      { name: 'Live chat', starter: false, pro: true, enterprise: true },
      { name: 'Phone support', starter: false, pro: false, enterprise: true },
      { name: 'Dedicated manager', starter: false, pro: false, enterprise: true },
    ],
  },
  {
    category: 'Security',
    items: [
      { name: 'SSL encryption', starter: true, pro: true, enterprise: true },
      { name: 'Two-factor auth', starter: true, pro: true, enterprise: true },
      { name: 'SSO / SAML', starter: false, pro: true, enterprise: true },
      { name: 'Advanced audit logs', starter: false, pro: false, enterprise: true },
    ],
  },
  {
    category: 'Integrations',
    items: [
      { name: 'Basic integrations', starter: true, pro: true, enterprise: true },
      { name: 'Premium integrations', starter: false, pro: true, enterprise: true },
      { name: 'Custom integrations', starter: false, pro: false, enterprise: true },
      { name: 'API access', starter: false, pro: true, enterprise: true },
    ],
  },
  {
    category: 'Analytics',
    items: [
      { name: 'Real-time dashboard', starter: true, pro: true, enterprise: true },
      { name: 'Custom reports', starter: false, pro: true, enterprise: true },
      { name: 'Export data (CSV/PDF)', starter: false, pro: true, enterprise: true },
      { name: 'Advanced filtering', starter: false, pro: true, enterprise: true },
      { name: 'Predictive insights', starter: false, pro: false, enterprise: true },
      { name: 'Custom dashboards', starter: false, pro: false, enterprise: true },
    ],
  },
] as const;

/** Money back guarantee info */
export const moneyBackGuarantee = {
  days: 30,
  title: '30-Day Money-Back Guarantee',
  description:
    'Try any plan risk-free. Not completely satisfied? Get a full refund within 30 days, no questions asked.',
} as const;

/** Pricing page metadata */
export const pricingMetadata = {
  title: 'Simple, Transparent Pricing',
  description:
    "Choose the plan that's right for you. Start with a 14-day free trial. No credit card required.",
  keywords: ['pricing', 'plans', 'subscription', 'SaaS pricing', 'enterprise'],
} as const;
