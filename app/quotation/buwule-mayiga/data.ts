export const ISSUER = {
  name: 'Musaazi Ignatius (Iggy)',
  title: 'Senior Product Designer & Art Director',
  location: 'Kampala, Uganda',
  website: 'musaaziignatius.com',
  email: 'musaaziignatius@gmail.com',
  phone: '+256 783 244 291',
} as const

export const CLIENT = {
  name: 'Buwule & Mayiga Advocates',
  address: 'Plot 23A, Akii Bua Road, Nakasero, Kampala',
  email: 'buma@buwuleandmayiga.com',
  website: 'www.buwuleandmayiga.com',
  tagline: 'Counsel for matters that matter.',
} as const

export const QUOTE = {
  number: 'BM-Q-2026-001',
  href: '/quotation/buwule-mayiga',
  project: 'Buwule & Mayiga Advocates — Website & Content Management Platform',
  subtitle: 'UI/UX design, development, deployment & 12-month hosting',
} as const

export const ISSUE_DATE = '11 December 2026'
export const VALIDITY = 'Valid for 30 days'

/** Planning rate used to convert USD subscriptions to UGX. */
export const USD_RATE = 4000

export const formatUgx = (value: number) => `UGX ${new Intl.NumberFormat('en-US').format(value)}`
export const number = (value: number) => new Intl.NumberFormat('en-US').format(value)

export const sections = [
  { id: 'commercials', label: 'Pricing & terms' },
  { id: 'summary', label: 'Summary' },
  { id: 'scope', label: 'Work delivered' },
  { id: 'deliverables', label: 'Deliverables' },
  { id: 'hosting', label: 'Hosting & subscriptions' },
  { id: 'assumptions', label: 'Assumptions & Exclusions' },
  { id: 'acceptance', label: 'Acceptance' },
] as const

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */

export type QuoteLine = {
  item: string
  note?: string
  qty: number
  unit: string
  rate: number
  usd?: number
}

/** A. Design, development & deployment (labour) — UGX 1,500,000 in total. */
export const labour: QuoteLine[] = [
  {
    item: 'UX/UI design & interface design system',
    note: 'Brand-aligned Interface system v1.1, page designs for the public site and CMS, brand intro and refinements',
    qty: 1, unit: 'lot', rate: 400000,
  },
  {
    item: 'Figma Professional subscription (design platform)',
    note: '2 months at US$20 per month, used for the design work',
    qty: 2, unit: 'month', rate: 20 * USD_RATE, usd: 20,
  },
  {
    item: 'Public website development',
    note: 'Home, Firm, Practice areas, Sectors, People, Insights, Videos, Experience, Contact, Search and legal pages',
    qty: 1, unit: 'lot', rate: 450000,
  },
  {
    item: 'Content management system (CMS) development',
    note: 'Roles & permissions, editorial approval workflow, enquiries, media library, audit log, settings',
    qty: 1, unit: 'lot', rate: 300000,
  },
  {
    item: 'Deployment, domain, SEO & quality assurance',
    note: 'Vercel set-up, buwuleandmayiga.com domain & SSL, SEO, security and accessibility checks, automated tests',
    qty: 1, unit: 'lot', rate: 190000,
  },
]

/** B. Hosting — 12 months of Vercel Pro. */
export const hosting: QuoteLine[] = [
  {
    item: 'Vercel Pro hosting subscription',
    note: '12 months at US$20 per month (US$240), live website and CMS',
    qty: 12, unit: 'month', rate: 20 * USD_RATE, usd: 20,
  },
  {
    item: 'Card payment & foreign-exchange charges',
    note: 'Bank charges for paying the USD subscription from Uganda',
    qty: 1, unit: 'lot', rate: 40000,
  },
]

/** Optional — not included in the total. */
export const optional: QuoteLine[] = [
  {
    item: 'Supabase Pro database subscription (optional)',
    note: '12 months at US$25 per month (US$300). Only needed if the firm chooses Supabase; Vercel can serve as the replacement',
    qty: 12, unit: 'month', rate: 25 * USD_RATE, usd: 25,
  },
]

export const lineTotal = (line: QuoteLine) => line.qty * line.rate
export const sum = (lines: QuoteLine[]) => lines.reduce((total, line) => total + lineTotal(line), 0)

export const labourTotal = sum(labour)
export const hostingTotal = sum(hosting)
export const optionalTotal = sum(optional)
export const grandTotal = labourTotal + hostingTotal

export const payments = [
  { stage: 'Hosting (Vercel, 12 months)', amount: hostingTotal, timing: 'Due before the subscription is activated / renewed in the firm’s name' },
  { stage: 'Design & development — 50%', amount: labourTotal / 2, timing: 'Due on acceptance of this quotation' },
  { stage: 'Design & development — balance 50%', amount: labourTotal / 2, timing: 'Due on final handover of the production website and CMS' },
]

/* ------------------------------------------------------------------ */
/* Work delivered                                                      */
/* ------------------------------------------------------------------ */

export const scope = [
  {
    title: 'Design & brand',
    items: [
      'Interface design system built on the firm’s brand: navy, burgundy and muted-blue palette, Inter typography, grid and spacing',
      '“bm” brand mark and wordmark, with a first-visit brand intro animation',
      'Designs for every public page and the CMS, iterated in Figma',
      'Accessibility-checked colours and contrast, mobile-first layouts',
    ],
  },
  {
    title: 'Public website',
    items: [
      'Homepage with leadership portrait carousel, firm overview and client showcase',
      'The Firm and organisation structure; Our story video',
      'Practice areas and Sectors, each with detail pages',
      'People directory with individual profiles and portraits',
      'Experience, Videos, site-wide Search, Privacy and Disclaimer pages',
    ],
  },
  {
    title: 'Insights (articles)',
    items: [
      'Insights library with the firm’s supplied articles, editorial covers and contributor bylines',
      'One-tap, smartphone-first filters for instant browsing by topic',
      'Editorial article layout with refined typography for long reads',
    ],
  },
  {
    title: 'Contact & enquiries',
    items: [
      'Redesigned contact page with office hours and open/closed status',
      'Verified office location and Google Maps pin (Plot 23A, Akii Bua Road)',
      'Enquiry form that issues a reference number, with privacy safeguards',
      'Light tracking-consent banner',
    ],
  },
  {
    title: 'Content management system',
    items: [
      'Secure sign-in with password reset',
      'Four roles: Super Admin, Content Editor, Content Approver, Enquiries Manager',
      'Editorial workflow: draft → submit for review → approve → publish or schedule',
      'Version history and preview before publishing',
      'Media library, enquiries inbox (assign, note, resolve) and notification outbox',
      'Users & roles, audit log, firm and contact-office settings',
    ],
  },
  {
    title: 'Deployment, SEO & quality',
    items: [
      'Deployed on Vercel with the buwuleandmayiga.com domain and SSL',
      'Search engine optimisation: canonical www URLs, sitemap, structured data and Search Console set-up',
      'Security hardening and review, performance and accessibility audits',
      '70 unit/integration and 39 end-to-end automated tests; continuous integration',
      'Database migrations prepared for Supabase, with a Vercel-hosted alternative',
    ],
  },
]

export const deliverables = [
  { title: 'Live website', body: 'The public website at www.buwuleandmayiga.com, responsive on phones, tablets and desktops.' },
  { title: 'Content management system', body: 'A CMS at /admin so the firm’s team can publish insights, manage people, clients and enquiries without a developer.' },
  { title: 'Design files', body: 'The Figma design system and page designs for the website and CMS.' },
  { title: 'Source code & documentation', body: 'The full codebase in a private repository, with architecture, operations, content onboarding and deployment guides.' },
  { title: 'Hosting for 12 months', body: 'Vercel Pro hosting for the website and CMS for 12 months from activation.' },
  { title: 'Handover', body: 'A walkthrough of the CMS for the firm’s team, plus account logins handed over to the firm.' },
]

export const assumptions = [
  'This quotation reflects the agreed project amount of UGX 2,500,000.',
  `USD subscriptions are converted at a planning rate of UGX ${number(USD_RATE)} per US$1. Large exchange-rate movements at the time of payment may change the hosting amount.`,
  'Subscriptions are billed by Vercel, Figma and Supabase in US dollars and renew after 12 months; renewals are quoted separately.',
  'The Supabase database subscription is optional and is not included in the total.',
  'Website content (text, photos, articles, portraits) is supplied and approved by the firm.',
  'Domain-name renewal, business email hosting, photography and new content writing are excluded.',
  'Major new features after handover are quoted separately.',
]
