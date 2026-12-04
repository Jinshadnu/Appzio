import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useWebsiteData } from '../context/WebsiteDataContext';
import { getAssetUrl } from '../utils/asset';
import { BrowserFrame } from '../components/common/BrowserFrame';
import { SectionLabel } from '../components/common/SectionLabel';
import { CtaBand, ArrowUpRightIcon, ArrowRightIcon } from '../components/common/CtaBand';

const marqueeClients = [
  { name: 'TEPHRA Contracting', italic: false },
  { name: 'Ghaf Books & Media', italic: true },
  { name: 'Prime Time Typing', italic: false },
  { name: 'Mikhael Gold & Diamonds', italic: true },
  { name: 'Bestie Detergents', italic: false },
  { name: 'Prime Time ERP', italic: true },
  { name: 'Carepoint Auto Hub', italic: false },
];

interface CapabilityItem {
  id: string;
  num: string;
  category: string;
  title: string;
  shortTag: string;
  description: string;
  deliverables: string[];
  stack: string[];
}

const capabilities: CapabilityItem[] = [
  {
    id: 'websites',
    num: '01',
    category: 'Digital Presence',
    title: 'Corporate websites',
    shortTag: 'Portals · Landing Pages · Technical SEO',
    description:
      'Corporate portals, business websites and high-converting landing pages, designed around your positioning and engineered for speed, structured SEO and flawless responsiveness from phone to ultra-wide.',
    deliverables: [
      'Custom design system & typography',
      'Local & international SEO schemas',
      'Sub-second edge delivery',
      'WhatsApp & CRM lead routing',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'ecommerce',
    num: '02',
    category: 'Digital Commerce',
    title: 'E-commerce platforms',
    shortTag: 'Storefronts · Payment Gateways · Checkout',
    description:
      'Modern commerce built for discovery and conversion: instant product search, catalogue filtering, abandoned-cart recovery, localised currencies and secure Stripe, Razorpay or GCC gateway checkout.',
    deliverables: [
      'Instant catalogue search & filtering',
      'Multi-currency & regional gateways',
      'Express mobile checkout flows',
      'Live inventory & courier sync',
    ],
    stack: ['Next.js Commerce', 'Stripe', 'Razorpay', 'PostgreSQL'],
  },
  {
    id: 'mobile',
    num: '03',
    category: 'Mobile Products',
    title: 'Mobile applications',
    shortTag: 'iOS · Android · Flutter & Native',
    description:
      'From wireframe to App Store and Play Store, we craft tactile mobile products in Flutter and native SDKs: 60fps interactions, offline-first caching, biometric auth and real-time push pipelines.',
    deliverables: [
      'Single-codebase iOS & Android apps',
      'Offline-first sync & caching',
      'Biometric auth & push pipelines',
      'Store review & publishing handled',
    ],
    stack: ['Flutter', 'Dart', 'Swift', 'Kotlin', 'Firebase'],
  },
  {
    id: 'software',
    num: '04',
    category: 'Cloud Engineering',
    title: 'Custom software',
    shortTag: 'SaaS · Portals · Admin Consoles',
    description:
      'Off-the-shelf software forces compromise. We build customer portals, internal consoles and data dashboards around your exact operational logic with 100% source code and IP ownership.',
    deliverables: [
      'Multi-tenant SaaS & portals',
      'Role-based admin consoles',
      'REST & GraphQL microservices',
      'Full IP & source code handover',
    ],
    stack: ['Node.js', 'PHP / Laravel', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'erp',
    num: '05',
    category: 'Business Operations',
    title: 'ERP, billing & POS',
    shortTag: 'UAE VAT · ZATCA · GST · Multi-Branch',
    description:
      'Replace fragmented spreadsheets with one source of truth. Multi-branch inventory, POS terminals, supplier purchase orders and real-time financial reporting — compliant with UAE FTA, ZATCA and Indian GST.',
    deliverables: [
      'UAE VAT, ZATCA & Indian GST compliance',
      'Touch-ready retail & restaurant POS',
      'Multi-branch stock reconciliation',
      'PDF & WhatsApp invoice dispatch',
    ],
    stack: ['React', 'Electron', 'PostgreSQL', 'ESC/POS'],
  },
  {
    id: 'desktop',
    num: '06',
    category: 'Workstation Apps',
    title: 'Desktop applications',
    shortTag: 'Windows · macOS · Offline-Ready',
    description:
      'For mission-critical processes that need deep OS access, peripheral integration and zero reliance on cloud latency, we engineer desktop software for Windows and macOS with automatic cloud sync.',
    deliverables: [
      'Native Windows & macOS installers',
      'Thermal printer & barcode SDKs',
      'Offline-ready embedded databases',
      'Automatic background cloud sync',
    ],
    stack: ['Electron', 'Flutter Desktop', 'SQLite', 'Node.js'],
  },
  {
    id: 'automation',
    num: '07',
    category: 'Workflow Sync',
    title: 'Automation & integrations',
    shortTag: 'WhatsApp Cloud API · CRM · Webhooks',
    description:
      'Data pipelines, automated WhatsApp customer updates, CRM sync bridges and audit bots that run around the clock — saving hundreds of team hours every month.',
    deliverables: [
      'WhatsApp Cloud API workflows',
      'CRM, payment & shipping bridges',
      'Automated document generation',
      'Executive KPI & alert telemetry',
    ],
    stack: ['Webhooks', 'REST APIs', 'Python', 'Serverless'],
  },
  {
    id: 'redesign',
    num: '08',
    category: 'Performance & Care',
    title: 'Redesign & maintenance',
    shortTag: 'UI/UX Overhaul · Speed · SLA Support',
    description:
      'We audit, re-architect and modernise legacy websites to current standards, then keep them healthy with Core Web Vitals tuning, security patches and zero-downtime migrations.',
    deliverables: [
      'Full UI/UX & speed overhaul',
      'Core Web Vitals 95+ tuning',
      'Zero-downtime server migrations',
      'Proactive SLA-backed support',
    ],
    stack: ['React', 'Vite', 'Cloudflare', 'CI/CD'],
  },
];

const CapabilityIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'websites':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    case 'ecommerce':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      );
    case 'mobile':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
          <path d="M12 18h.01" />
        </svg>
      );
    case 'software':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect width="7" height="9" x="3" y="3" rx="1" />
          <rect width="7" height="5" x="14" y="3" rx="1" />
          <rect width="7" height="9" x="14" y="12" rx="1" />
          <rect width="7" height="5" x="3" y="16" rx="1" />
        </svg>
      );
    case 'erp':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
          <path d="M8 7h8" />
          <path d="M8 11h8" />
          <path d="M8 15h5" />
        </svg>
      );
    case 'desktop':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="14" x="2" y="3" rx="2" />
          <line x1="8" x2="16" y1="21" y2="21" />
          <line x1="12" x2="12" y1="17" y2="21" />
        </svg>
      );
    case 'automation':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect width="8" height="8" x="3" y="3" rx="2" />
          <path d="M7 11v4a2 2 0 0 0 2 2h4" />
          <rect width="8" height="8" x="13" y="13" rx="2" />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
  }
};

const processSteps = [
  {
    num: '01',
    duration: '1–2 weeks',
    title: 'Discover',
    subtitle: 'Discovery & requirements',
    description:
      'We map your business model, customer journeys, technical constraints and the timeline you are working to.',
  },
  {
    num: '02',
    duration: '2–3 weeks',
    title: 'Design',
    subtitle: 'Architecture & UI/UX',
    description:
      'Wireframes, interactive Figma prototypes and data-model planning — signed off before a line of code is written.',
  },
  {
    num: '03',
    duration: '4–10 weeks',
    title: 'Develop',
    subtitle: 'Agile build & QA',
    description:
      'Type-safe frontend and backend work with weekly staging demos, cross-device testing and security review.',
  },
  {
    num: '04',
    duration: 'Ongoing',
    title: 'Deliver',
    subtitle: 'Launch & long-term care',
    description:
      'Zero-downtime launch, SSL, CDN and search indexing — then monitoring, tuning and SLA-backed support.',
  },
];

const clientTestimonials = [
  {
    quote:
      'Appzio delivered a corporate web presence that perfectly aligns with our engineering caliber. The minimalism, loading speed and clear technical service matrices have significantly boosted our credibility during international contractor pre-qualifications in Dubai.',
    author: 'Fahad Al-Mazrouei',
    initials: 'FA',
    role: 'Executive Director',
    company: 'TEPHRA MEP Contracting, Dubai',
    engagement: 'Corporate Portal · Dubai, UAE',
    projectSlug: 'tephra-ae',
  },
  {
    quote:
      'Working with Appzio transformed our literary catalog into a seamless online bookstore. Our readers love the effortless browsing, fast search, and clean reading aesthetic across both mobile and desktop.',
    author: 'Dr. Abdul Rahman Ghaf',
    initials: 'AG',
    role: 'Founder & Publisher',
    company: 'Ghaf Books & Media LLP',
    engagement: 'E-commerce Bookstore · India & GCC',
    projectSlug: 'ghaf-books-media',
  },
  {
    quote:
      'Our Abu Dhabi clients needed a simple way to understand over thirty government typing and visa services. Appzio structured everything with clarity and integrated direct WhatsApp routing that doubled our daily enquiries.',
    author: 'Mohammed Mansoor',
    initials: 'MM',
    role: 'Managing Partner',
    company: 'Prime Time Typing Services, Abu Dhabi',
    engagement: 'Bilingual Portal & ERP · Abu Dhabi',
    projectSlug: 'prime-time-typing',
  },
  {
    quote:
      'Appzio captured the royal heritage of our bridal collections in a refined digital showcase. Every detail—from typography to mobile responsiveness—communicates luxury and trust.',
    author: 'Suhail Mikhael',
    initials: 'SM',
    role: 'Creative Director',
    company: 'Mikhael Gold & Diamonds, Kerala',
    engagement: 'Luxury Digital Showroom · Kerala',
    projectSlug: 'mikhael-gold-diamonds',
  },
];

const techRows = [
  {
    num: '01',
    id: 'web',
    category: 'Web Engineering',
    subtitle: 'Sub-second edge web portals & storefronts',
    accent: '#16BDEB',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'Vite'],
  },
  {
    num: '02',
    id: 'mobile',
    category: 'Mobile Platforms',
    subtitle: 'Fluid 60fps iOS & Android experiences',
    accent: '#3B82F6',
    items: ['Flutter', 'Dart', 'Swift', 'Kotlin', 'Firebase'],
  },
  {
    num: '03',
    id: 'backend',
    category: 'Backend & Data',
    subtitle: 'Scalable APIs, ERP engines & secure ledgers',
    accent: '#8B5CF6',
    items: ['Node.js', 'PHP / Laravel', 'PostgreSQL', 'MySQL', 'Redis', 'REST & GraphQL'],
  },
  {
    num: '04',
    id: 'desktop',
    category: 'Desktop & Cloud Ops',
    subtitle: 'Offline POS workstations & global CDN hosting',
    accent: '#2CE0FF',
    items: ['Electron', 'Flutter Desktop', 'SQLite', 'Docker', 'Cloudflare', 'CI/CD'],
  },
];

interface FeaturedWorkItem {
  slug: string;
  num: string;
  category: string;
  filterGroup: 'Websites' | 'E-commerce' | 'ERP & Software';
  location: string;
  title: string;
  headline: string;
  description: string;
  impact: string;
  url: string;
  liveUrl?: string;
  image: string;
  accent: string;
  tags: string[];
}

const featuredFallback: FeaturedWorkItem[] = [
  {
    slug: 'tephra-ae',
    num: '01',
    category: 'Corporate Portal',
    filterGroup: 'Websites',
    location: 'Dubai, UAE',
    title: 'TEPHRA',
    headline: 'A corporate presence with the precision of the engineering behind it.',
    description:
      'A Swiss-inspired corporate portal presenting multi-discipline MEP contracting capabilities, local UAE SEO schemas and direct procurement routing.',
    impact: '99+ Core Web Vitals · UAE Tender Ready',
    url: 'tephra.ae',
    liveUrl: 'https://tephra.ae/',
    image: '/assets/projects/tephra-full.png',
    accent: '#16BDEB',
    tags: ['Corporate SEO', 'Responsive UI', 'WhatsApp Routing'],
  },
  {
    slug: 'ghaf-books-media',
    num: '02',
    category: 'E-commerce Platform',
    filterGroup: 'E-commerce',
    location: 'India & GCC',
    title: 'Ghaf Books & Media',
    headline: 'An editorial bookstore that honours the written word.',
    description:
      'An inviting literary commerce platform with dynamic catalogue filtering, multi-format editions and streamlined checkout built for fast discovery.',
    impact: 'Instant Search · Multi-Format Checkout',
    url: 'ghafbooksandmedia.com',
    liveUrl: 'https://ghafbooksandmedia.com/',
    image: '/assets/projects/ghafbooks-preview.png',
    accent: '#2364D8',
    tags: ['Next.js', 'E-commerce', 'Payment Gateway'],
  },
  {
    slug: 'prime-time-typing',
    num: '03',
    category: 'Business Portal',
    filterGroup: 'Websites',
    location: 'Abu Dhabi, UAE',
    title: 'Prime Time Typing',
    headline: '30+ government services, made simple to navigate.',
    description:
      'A bilingual English & Arabic business portal organising Tasheel, MOHRE, ICP and MOFA document services with instant WhatsApp consultation.',
    impact: '2x Daily Enquiries · Bilingual UI',
    url: 'primetimetypingservice.com',
    liveUrl: 'https://primetimetypingservice.com/',
    image: '/assets/projects/primetime-preview.png',
    accent: '#6326C5',
    tags: ['Bilingual UI', 'UAE Local SEO', 'Lead Conversion'],
  },
  {
    slug: 'mikhael-gold-diamonds',
    num: '04',
    category: 'Luxury Showcase',
    filterGroup: 'Websites',
    location: 'Kerala, India',
    title: 'Mikhael Gold & Diamonds',
    headline: 'Royal Kerala craftsmanship, translated into a refined digital showroom.',
    description:
      'A bespoke jewellery showcase pairing high-resolution bridal collections with editorial typography and direct boutique appointment booking.',
    impact: 'BIS 916 Bridal Digital Showroom',
    url: 'mikhaelgold.com',
    liveUrl: 'https://jinshadnu.github.io/mikhael-gold/',
    image: '/assets/projects/mikhaelgold-preview.png',
    accent: '#16BDEB',
    tags: ['Luxury UI', 'Art Direction', 'Mobile Showroom'],
  },
  {
    slug: 'bestie-detergents',
    num: '05',
    category: 'FMCG Brand Website',
    filterGroup: 'Websites',
    location: 'Kerala, India',
    title: 'Bestie Detergents',
    headline: 'Experience the power of perfect clean, presented with modern brand polish.',
    description:
      'A fast-loading FMCG product showcase for laundry liquids, dishwash and floor cleaners with structured local SEO and direct distributor enquiry routing.',
    impact: '5.0★ Brand Rating · WebP Speed',
    url: 'bestiedetergents.com',
    liveUrl: 'https://bestiedetergents.com/',
    image: '/assets/projects/bestie-preview.webp',
    accent: '#2364D8',
    tags: ['FMCG Brand', 'WebP Performance', 'Distributor Enquiries'],
  },
  {
    slug: 'primetime-erp',
    num: '06',
    category: 'ERP & Billing Software',
    filterGroup: 'ERP & Software',
    location: 'Abu Dhabi, UAE',
    title: 'Prime Time ERP',
    headline: 'Custom ERP & UAE VAT billing built for high-volume service operations.',
    description:
      'An end-to-end ERP suite unifying split-VAT invoicing, government fee ledgers, corporate credit accounts, staff tracking and real-time cash reconciliation.',
    impact: 'UAE FTA VAT Compliant · POS Ready',
    url: 'primetimeerp.appzio.net',
    image: '/assets/projects/apex-cover.png',
    accent: '#6326C5',
    tags: ['ERP Software', 'UAE VAT Billing', 'Corporate Ledgers'],
  },
];

const StarSparkle: React.FC = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="text-[#16BDEB]"
  >
    <path d="M12 1.5c.5 5.6 4.9 10 10.5 10.5-5.6.5-10 4.9-10.5 10.5C11.5 16.9 7.1 12.5 1.5 12 7.1 11.5 11.5 7.1 12 1.5Z" />
  </svg>
);


export const Home: React.FC = () => {
  const { projects, testimonials } = useWebsiteData();
  const [openCap, setOpenCap] = useState<string>('websites');
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);
  const [workFilter, setWorkFilter] = useState<'All' | 'Websites' | 'E-commerce' | 'ERP & Software'>('All');

  useEffect(() => {
    document.title = 'APPZIO — Digital Solutions That Move Your Business Forward';
    window.scrollTo(0, 0);
  }, []);

  // Dynamically combine DB projects (via API / SQLite / MySQL) with curated presentation metadata
  const workItems = useMemo<FeaturedWorkItem[]>(() => {
    const published = projects.filter((p) => Number(p.is_published ?? 1) === 1);
    if (!published.length) return featuredFallback;

    const accents = ['#16BDEB', '#2364D8', '#6326C5'];
    const fallbackMap = new Map(featuredFallback.map((f) => [f.slug, f]));

    const mapped = published
      .filter((p) => Number(p.is_featured ?? 1) === 1 || fallbackMap.has(p.slug))
      .map((p, idx) => {
        const preset = fallbackMap.get(p.slug);
        const catLower = (p.category || '').toLowerCase();
        const filterGroup: FeaturedWorkItem['filterGroup'] =
          preset?.filterGroup ||
          (catLower.includes('e-commerce') || catLower.includes('commerce')
            ? 'E-commerce'
            : catLower.includes('erp') || catLower.includes('software') || catLower.includes('billing') || catLower.includes('pos')
            ? 'ERP & Software'
            : 'Websites');

        const cleanDomain = p.live_url
          ? p.live_url.replace(/^https?:\/\//, '').replace(/\/$/, '')
          : preset?.url || `${p.slug}.appzio.net`;

        return {
          slug: p.slug,
          num: String(idx + 1).padStart(2, '0'),
          category: preset?.category || p.category,
          filterGroup,
          location: preset?.location || (p.client?.match(/\(([^)]+)\)/)?.[1] ?? 'UAE & India'),
          title: preset?.title || p.title,
          headline: preset?.headline || p.tagline || p.short_description,
          description: preset?.description || p.short_description,
          impact: preset?.impact || (p.key_features?.[0] ?? 'Custom Engineered Delivery'),
          url: cleanDomain,
          liveUrl: p.live_url || preset?.liveUrl,
          image: p.thumbnail || p.cover_image || preset?.image || '/assets/projects/tephra-full.png',
          accent: preset?.accent || accents[idx % accents.length],
          tags: (p.technologies && p.technologies.length > 0 ? p.technologies : preset?.tags || []).slice(0, 4),
        };
      });

    return mapped.length > 0 ? mapped : featuredFallback;
  }, [projects]);

  // Dynamically hydrate testimonials from DB while preserving initials & engagement metadata
  const activeTestimonials = useMemo(() => {
    const published = testimonials.filter((t) => Number(t.is_published ?? 1) === 1);
    if (!published.length) return clientTestimonials;

    const presetByName = new Map(clientTestimonials.map((c) => [c.author.toLowerCase(), c]));
    return published.map((t) => {
      const preset = presetByName.get(t.client_name.toLowerCase());
      const words = t.client_name.replace(/^Dr\.\s+/i, '').trim().split(/\s+/);
      const initials =
        preset?.initials ||
        ((words[0]?.[0] || 'A') + (words[words.length - 1]?.[0] || 'Z')).toUpperCase();

      return {
        quote: t.review,
        author: t.client_name,
        initials,
        role: t.client_title || preset?.role || 'Executive Partner',
        company: t.company || preset?.company || '',
        engagement: preset?.engagement || 'Verified Client Delivery',
        projectSlug: preset?.projectSlug || 'tephra-ae',
      };
    });
  }, [testimonials]);

  const safeTestimonialIdx = activeTestimonial < activeTestimonials.length ? activeTestimonial : 0;
  const currentTestimonial = activeTestimonials[safeTestimonialIdx] || clientTestimonials[0];
  const totalProjectsCount = Math.max(projects.length, workItems.length, 7);

  const prevTestimonial = () =>
    setActiveTestimonial((i) => (i === 0 ? activeTestimonials.length - 1 : i - 1));
  const nextTestimonial = () =>
    setActiveTestimonial((i) => (i + 1) % activeTestimonials.length);

  return (
    <div className="bg-ink text-bone">
      {/* ══════════════════════════════════════════════════
          SECTION 1 — EXECUTIVE HERO BANNER (Transparent HD Studio Background)
      ══════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:min-h-[94vh] lg:flex lg:items-center lg:pb-24 lg:pt-32">
        {/* 1. High-Definition Transparent Studio Photograph */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src={getAssetUrl('/assets/hero/hero-agency-studio-hd.jpg')}
            alt=""
            loading="eager"
            decoding="async"
            className="h-full w-full scale-[1.02] object-cover object-center opacity-[0.62] saturate-[1.05]"
          />

          {/* 2. Calibrated Horizontal Transparency Gradient (Crisp left text contrast + visible center/right studio depth) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(7,11,20,0.96) 0%, rgba(7,11,20,0.86) 34%, rgba(7,11,20,0.45) 62%, rgba(7,11,20,0.30) 100%)',
            }}
          />

          {/* 3. Seamless Top Navbar & Bottom Section Vertical Fade */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(7,11,20,0.80) 0%, rgba(7,11,20,0.10) 20%, rgba(7,11,20,0.15) 76%, #070B14 100%)',
            }}
          />
        </div>

        {/* 4. Subtle Architectural Grid + Layered Appzio Brand Lighting */}
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-32 -top-24 h-[640px] w-[640px] rounded-full opacity-80 blur-[120px]"
          style={{
            background:
              'radial-gradient(closest-side, rgba(22,189,235,0.20), rgba(35,100,216,0.14) 45%, rgba(99,38,197,0.12) 72%, transparent)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-40 bottom-0 h-[480px] w-[480px] rounded-full opacity-65 blur-[120px]"
          style={{
            background:
              'radial-gradient(closest-side, rgba(99,38,197,0.16), rgba(35,100,216,0.10) 55%, transparent)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#16BDEB]/35 to-transparent"
          aria-hidden="true"
        />

        <div className="shell relative w-full">
          {/* Top Executive Status Bar */}
          <div
            className="rise mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-bone/10 pb-6 lg:mb-12"
            style={{ '--d': '0ms' } as React.CSSProperties}
          >
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[#16BDEB]/25 bg-[#16BDEB]/[0.06] px-4 py-1.5 text-[0.78rem] font-medium text-bone/90 backdrop-blur-md">
              <span className="live-dot" />
              Available for new projects — UAE, GCC &amp; worldwide
            </p>
            <p className="eyebrow hidden text-bone/50 sm:block">
              Websites · Mobile Apps · ERP &amp; Custom Software — Est. Kerala
            </p>
          </div>

          {/* Editorial Left-Aligned Hero Content */}
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7 xl:col-span-6">
              <h1 className="text-[clamp(2.85rem,5.2vw,5.35rem)] leading-[0.95] tracking-[-0.048em] text-bone">
                <span className="rise block" style={{ '--d': '70ms' } as React.CSSProperties}>
                  Digital solutions
                </span>
                <span className="rise block" style={{ '--d': '140ms' } as React.CSSProperties}>
                  that move your
                </span>
                <span className="rise block" style={{ '--d': '210ms' } as React.CSSProperties}>
                  business{' '}
                  <span className="serif-accent text-brand-gradient-bright pr-2">
                    forward.
                  </span>
                </span>
              </h1>

              <p
                className="rise mt-7 max-w-xl text-base leading-relaxed text-bone/70 sm:text-lg"
                style={{ '--d': '280ms' } as React.CSSProperties}
              >
                APPZIO is a design-led software engineering studio. We architect high-converting corporate websites, mobile applications, e-commerce platforms, and custom ERP systems — with senior engineers on every call.
              </p>

              {/* Signature CTA Row */}
              <div
                className="rise mt-9 flex flex-wrap items-center gap-3.5"
                style={{ '--d': '350ms' } as React.CSSProperties}
              >
                <Link to="/contact" className="btn btn-primary">
                  <span>Start a project</span>
                  <span className="btn-dot">
                    <ArrowUpRightIcon />
                  </span>
                </Link>
                <Link to="/portfolio" className="btn btn-ghost">
                  <span>Explore our work</span>
                  <span className="btn-dot">
                    <ArrowRightIcon />
                  </span>
                </Link>
              </div>

              {/* Executive Credibility Metrics Strip */}
              <div
                className="rise mt-12 grid grid-cols-3 gap-5 border-t border-bone/10 pt-7 sm:gap-8"
                style={{ '--d': '420ms' } as React.CSSProperties}
              >
                <div>
                  <p className="font-display text-lg font-semibold tracking-tight text-bone sm:text-2xl">
                    UAE · GCC
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/45 sm:text-[11px]">
                    &amp; India delivery
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg font-semibold tracking-tight text-[#16BDEB] sm:text-2xl">
                    100%
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/45 sm:text-[11px]">
                    Code &amp; IP ownership
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg font-semibold tracking-tight text-bone sm:text-2xl">
                    &lt; 24 hrs
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/45 sm:text-[11px]">
                    Lead engineer reply
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Trusted-By Client Row (Hero Footer) */}
          <div
            className="rise mt-14 flex flex-col gap-5 border-t border-bone/12 pt-7 lg:mt-16 lg:flex-row lg:items-center lg:gap-10"
            style={{ '--d': '480ms' } as React.CSSProperties}
          >
            <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/50">
              Trusted by businesses across UAE &amp; India
            </p>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {['TEPHRA', 'Ghaf Books & Media', 'Bestie Detergents', 'Prime Time', 'Mikhael Gold', 'Carepoint Auto Hub'].map(
                (name) => (
                  <li
                    key={name}
                    className="font-display text-[0.95rem] font-semibold tracking-tight text-bone/60 transition-colors hover:text-[#16BDEB]"
                  >
                    {name}
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 2 — INFINITE CLIENTS MARQUEE
      ══════════════════════════════════════════════════ */}
      <section aria-label="Clients" className="marquee overflow-hidden border-y border-bone/10 bg-ink-2 py-7">
        <div className="marquee-track" aria-hidden="true">
          {[...marqueeClients, ...marqueeClients].map((client, idx) => (
            <span key={idx} className="flex items-center">
              <span
                className={`px-10 text-[clamp(1.6rem,3vw,2.6rem)] tracking-tight text-bone/80 ${
                  client.italic ? 'serif-accent' : 'font-display font-medium'
                }`}
              >
                {client.name}
              </span>
              <StarSparkle />
            </span>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 3 — 01 THE STUDIO (Executive Editorial Split)
      ══════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-24 sm:py-32 lg:py-36">
        {/* Subtle Brand Ambient Glow */}
        <div
          className="pointer-events-none absolute left-1/4 top-0 h-[420px] w-[520px] -translate-x-1/2 rounded-full opacity-55 blur-[130px]"
          style={{
            background:
              'radial-gradient(closest-side, rgba(22,189,235,0.14), rgba(35,100,216,0.1) 50%, transparent)',
          }}
          aria-hidden="true"
        />

        <div className="shell relative">
          {/* Section Top Bar */}
          <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-bone/10 pb-6 lg:mb-16">
            <SectionLabel index="01" label="The studio" />
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-bone/65 transition-colors hover:text-[#16BDEB]"
            >
              <span>About APPZIO</span>
              <ArrowUpRightIcon
                size={14}
                className="text-[#16BDEB] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column (4 cols): Architectural Studio Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4"
            >
              <div className="group flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-bone/12 bg-[#0B1221] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.85)] transition-colors duration-500 hover:border-[#16BDEB]/40">
                {/* Clean Unobstructed Studio Photograph */}
                <div className="img-zoom relative aspect-[16/11] w-full overflow-hidden">
                  <img
                    src={getAssetUrl('/hero-bg-realistic-hd.jpg')}
                    alt="APPZIO Engineering Studio"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221] via-[#0B1221]/25 to-transparent" />
                </div>

                {/* Structured Studio Details Panel */}
                <div className="flex flex-1 flex-col justify-between p-6 pt-4 sm:p-7 sm:pt-5">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#16BDEB]/25 bg-[#16BDEB]/[0.08] px-3 py-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#16BDEB]" />
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2CE0FF]">
                        Kerala · UAE · GCC
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-white">
                      Senior Engineers on Every Call
                    </h3>
                    <p className="mt-2 font-sans text-xs leading-[1.65] text-slate-300/80">
                      Direct collaboration from system architecture to cloud deployment — zero account-manager handoffs, zero templates.
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-4 border-t border-bone/10 pt-4">
                    <div>
                      <p className="font-display text-base font-bold text-white">In-House</p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Engineering team
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-[#2CE0FF]">100%</p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Bespoke code
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column (8 cols): Restrained Executive Headline + 3 Pillar Cards */}
            <div className="flex flex-col justify-between lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-5 h-[2px] w-12 bg-brand-gradient" aria-hidden="true" />

                <h2 className="font-display text-[clamp(1.95rem,3.4vw,3.15rem)] font-bold leading-[1.15] tracking-[-0.032em] text-white">
                  We partner with ambitious businesses to build digital assets that{' '}
                  <span className="text-brand-gradient-bright">elevate reputation</span>{' '}
                  and drive measurable growth.
                </h2>

                <p className="mt-5 max-w-2xl font-sans text-[1rem] leading-[1.75] text-slate-300/85 sm:text-[1.06rem]">
                  We don’t just write code. Every architecture, interface, and workflow we craft is judged on real commercial outcomes — qualified enquiries, higher conversion rates, and hours returned to your team.
                </p>
              </motion.div>

              {/* 3 Refined Pillar Cards */}
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    num: '01',
                    title: 'Design-led',
                    tag: 'UI/UX · Motion',
                    accent: '#16BDEB',
                    body: 'Refined visual hierarchy, considered motion, and modern interfaces that earn customer trust instantly.',
                    icon: (
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    ),
                  },
                  {
                    num: '02',
                    title: 'Engineering-first',
                    tag: 'React · Flutter · Node',
                    accent: '#3B82F6',
                    body: 'Production-tested stacks — React, Next.js, Flutter, Node.js, PostgreSQL — never bloated templates.',
                    icon: (
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                      </svg>
                    ),
                  },
                  {
                    num: '03',
                    title: 'Business-driven',
                    tag: 'Conversion · ROI',
                    accent: '#8B5CF6',
                    body: 'Every screen is architected around measurable results across enquiries, sales, and daily operations.',
                    icon: (
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                        <polyline points="16 7 22 7 22 13" />
                      </svg>
                    ),
                  },
                ].map((pillar, i) => (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-bone/10 bg-[#0B1221]/90 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#16BDEB]/40 hover:bg-[#101A30]"
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100"
                      aria-hidden="true"
                    />

                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className="grid h-9 w-9 place-items-center rounded-xl border border-bone/10 bg-[#070B14] transition-colors group-hover:border-[#16BDEB]/40"
                          style={{ color: pillar.accent }}
                        >
                          {pillar.icon}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-slate-400">{pillar.num}</span>
                      </div>

                      <h3 className="mt-5 font-display text-[1.12rem] font-bold tracking-[-0.02em] text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 font-sans text-[0.89rem] leading-[1.65] text-slate-300/80">
                        {pillar.body}
                      </p>
                    </div>

                    <p className="mt-6 border-t border-white/10 pt-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2CE0FF]">
                      {pillar.tag}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 4 — 02 CAPABILITIES (Executive Light Band + Architectural Cards)
      ══════════════════════════════════════════════════ */}
      <section
        aria-labelledby="services-heading"
        className="relative overflow-hidden bg-[#F5F8FD] py-24 text-ink sm:py-32"
      >
        {/* Subtle Light Architectural Glow & Hairline Grid */}
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full opacity-70 blur-[120px]"
          style={{
            background:
              'radial-gradient(closest-side, rgba(22,189,235,0.12), rgba(35,100,216,0.08) 55%, transparent)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-32 bottom-0 h-[440px] w-[440px] rounded-full opacity-60 blur-[110px]"
          style={{
            background:
              'radial-gradient(closest-side, rgba(99,38,197,0.09), rgba(35,100,216,0.05) 55%, transparent)',
          }}
          aria-hidden="true"
        />

        <div className="shell relative grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Executive Column (4 cols) */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionLabel index="02" label="Capabilities" tone="light" />

              <h2
                id="services-heading"
                className="mt-6 font-display text-[clamp(2.35rem,4.1vw,3.65rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#070B14]"
              >
                Everything you need to{' '}
                <span className="text-brand-gradient">grow online.</span>
              </h2>

              <p className="mt-5 max-w-sm font-sans text-[1.02rem] leading-[1.7] text-slate-600">
                From your first impression to the mission-critical systems running behind the counter — one team, one standard of craft.
              </p>

              <Link to="/services" className="btn btn-primary mt-8">
                <span>Explore all services</span>
                <span className="btn-dot">
                  <ArrowUpRightIcon />
                </span>
              </Link>

              {/* Executive Discipline Summary Box */}
              <div className="mt-10 hidden rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-[0_12px_35px_-15px_rgba(15,23,42,0.08)] backdrop-blur-sm lg:block">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2364D8]">
                  Full-Stack Delivery
                </p>
                <div className="mt-3.5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-3.5">
                  <div>
                    <p className="font-display text-xl font-bold text-[#070B14]">08</p>
                    <p className="text-xs text-slate-500">Core disciplines</p>
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold text-[#2364D8]">100%</p>
                    <p className="text-xs text-slate-500">Bespoke engineered</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Architectural Capability Cards (8 cols) */}
          <div className="lg:col-span-8">
            <ul className="space-y-3">
              {capabilities.map((cap) => {
                const isOpen = openCap === cap.id;
                return (
                  <li
                    key={cap.id}
                    className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? 'border-[#2364D8]/35 bg-white shadow-[0_22px_50px_-15px_rgba(35,100,216,0.14)]'
                        : 'border-slate-200/90 bg-white/85 hover:border-[#2364D8]/30 hover:bg-white hover:shadow-[0_10px_30px_-12px_rgba(15,23,42,0.08)]'
                    }`}
                  >
                    {/* Active Brand Gradient Top Strip */}
                    {isOpen && (
                      <span
                        className="absolute inset-x-0 top-0 h-[3px] bg-brand-gradient"
                        aria-hidden="true"
                      />
                    )}

                    <h3 className="m-0">
                      <button
                        type="button"
                        onClick={() => setOpenCap(isOpen ? '' : cap.id)}
                        aria-expanded={isOpen}
                        aria-controls={`svc-panel-${cap.id}`}
                        className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7 sm:py-6"
                      >
                        <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                          {/* Icon Tile */}
                          <span
                            className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition-all duration-300 ${
                              isOpen
                                ? 'border-transparent bg-brand-gradient text-white shadow-sm'
                                : 'border-slate-200/80 bg-[#F5F8FD] text-[#2364D8] group-hover:border-[#2364D8]/35 group-hover:bg-blue-50'
                            }`}
                          >
                            <CapabilityIcon id={cap.id} />
                          </span>

                          {/* Number, Title & Micro Discipline Tag */}
                          <div className="min-w-0">
                            <div className="flex items-center gap-2.5">
                              <span className="font-mono text-[11px] font-semibold tracking-wider text-[#2364D8]">
                                {cap.num}
                              </span>
                              <span className="h-1 w-1 rounded-full bg-slate-300" />
                              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500">
                                {cap.category}
                              </span>
                            </div>

                            <span className="mt-0.5 block truncate font-display text-[1.25rem] font-bold tracking-[-0.025em] text-[#070B14] transition-colors group-hover:text-[#2364D8] sm:text-[1.6rem]">
                              {cap.title}
                            </span>

                            {!isOpen && (
                              <span className="mt-0.5 hidden truncate font-sans text-xs text-slate-500 sm:block">
                                {cap.shortTag}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Expand/Collapse Toggle Circle */}
                        <span
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-400 ${
                            isOpen
                              ? 'rotate-45 border-transparent bg-brand-gradient text-white shadow-sm'
                              : 'border-slate-200 bg-slate-50/80 text-slate-600 group-hover:border-[#2364D8]/40 group-hover:bg-blue-50 group-hover:text-[#2364D8]'
                          }`}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`svc-panel-${cap.id}`}
                          role="region"
                          aria-label={cap.title}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-6 sm:px-7 sm:pb-7">
                            <div className="grid gap-6 rounded-xl border border-slate-200/75 bg-[#F7F9FD] p-5 sm:p-6 md:grid-cols-[1.25fr_1fr]">
                              {/* Overview + Tech Pills + Action */}
                              <div className="flex flex-col justify-between gap-5">
                                <div>
                                  <p className="font-sans text-[0.96rem] leading-[1.7] text-slate-600">
                                    {cap.description}
                                  </p>
                                  <div className="mt-4 flex flex-wrap gap-1.5">
                                    {cap.stack.map((tech) => (
                                      <span
                                        key={tech}
                                        className="rounded-md border border-slate-200/90 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                                      >
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                </div>

                                <Link
                                  to="/contact"
                                  className="inline-flex w-fit items-center gap-1.5 font-sans text-xs font-semibold text-[#2364D8] transition-colors hover:text-[#6326C5]"
                                >
                                  <span>Discuss {cap.title.toLowerCase()}</span>
                                  <ArrowUpRightIcon size={14} />
                                </Link>
                              </div>

                              {/* Deliverables Checklist */}
                              <div className="border-t border-slate-200/75 pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                                <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                                  Key Deliverables
                                </p>
                                <ul className="grid gap-2.5 font-sans text-[0.92rem] text-slate-700">
                                  {cap.deliverables.map((item) => (
                                    <li key={item} className="flex items-start gap-2.5">
                                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-blue-100 text-[#2364D8]">
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                          <path d="M20 6 9 17l-5-5" />
                                        </svg>
                                      </span>
                                      <span className="leading-snug">{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 5 — 03 SELECTED WORK (Architectural Case Study Stage Cards)
      ══════════════════════════════════════════════════ */}
      <section aria-labelledby="work-heading" className="relative overflow-hidden py-24 sm:py-32">
        {/* Subtle Ambient Cyan/Blue Depth */}
        <div
          className="pointer-events-none absolute right-0 top-24 h-[520px] w-[520px] rounded-full opacity-45 blur-[140px]"
          style={{
            background:
              'radial-gradient(closest-side, rgba(22,189,235,0.16), rgba(35,100,216,0.10) 55%, transparent)',
          }}
          aria-hidden="true"
        />

        <div className="shell relative">
          {/* Balanced 12-Col Section Header + Interactive Filter Bar */}
          <div className="grid items-end gap-8 border-b border-bone/10 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel index="03" label="Selected work" />
              <h2
                id="work-heading"
                className="mt-5 font-display text-[clamp(2.4rem,4.6vw,3.95rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white"
              >
                Work that{' '}
                <span className="text-brand-gradient-bright">earns trust.</span>
              </h2>
            </div>

            <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end lg:text-right">
              <p className="max-w-md font-sans text-[0.98rem] leading-relaxed text-slate-300/85">
                Corporate portals, e-commerce, luxury showcases, and enterprise ERP systems delivered for clients across Dubai, Abu Dhabi, and Kerala.
              </p>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter featured work">
                {(['All', 'Websites', 'E-commerce', 'ERP & Software'] as const).map((tab) => {
                  const active = workFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setWorkFilter(tab)}
                      className={`rounded-full px-4 py-1.5 font-sans text-xs font-medium transition-all ${
                        active
                          ? 'bg-brand-gradient text-white shadow-brand-sm'
                          : 'border border-bone/15 bg-bone/[0.03] text-bone/65 hover:border-[#16BDEB]/50 hover:text-bone'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Architectural Case Study Stage Cards */}
          <div className="mt-12 space-y-8 sm:space-y-10">
            {workItems
              .filter((w) => workFilter === 'All' || w.filterGroup === workFilter)
              .map((work, idx) => {
                const reversed = idx % 2 === 1;
                return (
                  <motion.article
                    key={work.slug}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative overflow-hidden rounded-[26px] border border-bone/12 bg-[#0B1221]/95 p-5 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.85)] transition-all duration-500 hover:border-[#16BDEB]/40 sm:p-8 lg:p-10"
                  >
                    {/* Animated Top Appzio Brand Accent Bar */}
                    <span
                      className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-700 group-hover:scale-x-100"
                      aria-hidden="true"
                    />

                    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                      {/* Browser Frame Showcase (7 cols) */}
                      <div className={`relative lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                        <div
                          className="pointer-events-none absolute -inset-8 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-90"
                          style={{
                            background: `radial-gradient(closest-side, ${work.accent}2E, transparent)`,
                          }}
                          aria-hidden="true"
                        />
                        <Link
                          to={`/portfolio/${work.slug}`}
                          aria-label={`${work.title} — ${work.category} case study`}
                          className="img-zoom relative block"
                        >
                          <BrowserFrame url={work.url} src={work.image} alt={`${work.title} website`} />
                        </Link>
                      </div>

                      {/* Editorial Case Study Details (5 cols) */}
                      <div className={`flex flex-col justify-between lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                        <div>
                          {/* Meta Row */}
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-xs font-semibold text-[#16BDEB]">
                              {work.num}
                            </span>
                            <span className="rounded-full border border-[#16BDEB]/25 bg-[#16BDEB]/[0.08] px-3 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#2CE0FF]">
                              {work.category}
                            </span>
                            <span className="font-mono text-[11px] text-slate-400">
                              {work.location}
                            </span>
                          </div>

                          <Link to={`/portfolio/${work.slug}`} className="block">
                            <h3 className="mt-4 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white transition-colors group-hover:text-[#2CE0FF]">
                              {work.title}
                            </h3>
                          </Link>

                          <p className="mt-3 font-display text-[1.08rem] font-medium leading-[1.45] text-slate-200">
                            {work.headline}
                          </p>

                          <p className="mt-3 font-sans text-[0.94rem] leading-[1.68] text-slate-400">
                            {work.description}
                          </p>

                          {/* Impact & Delivery Strip */}
                          <div className="mt-6 grid grid-cols-1 gap-3 border-y border-bone/10 py-4 sm:grid-cols-2">
                            <div>
                              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">
                                Deliverable Outcome
                              </p>
                              <p className="mt-1 font-sans text-xs font-semibold text-[#2CE0FF]">
                                {work.impact}
                              </p>
                            </div>
                            <div>
                              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">
                                Production Domain
                              </p>
                              <p className="mt-1 truncate font-mono text-xs text-slate-200">
                                {work.url}
                              </p>
                            </div>
                          </div>

                          {/* Tech Chips */}
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {work.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-bone/10 bg-[#070B14]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Actions Row */}
                        <div className="mt-7 flex flex-wrap items-center gap-3">
                          <Link
                            to={`/portfolio/${work.slug}`}
                            className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-5 py-2.5 font-sans text-xs font-semibold text-white shadow-brand-sm transition-all hover:brightness-110"
                          >
                            <span>View case study</span>
                            <ArrowUpRightIcon size={14} />
                          </Link>

                          {work.liveUrl && (
                            <a
                              href={work.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-bone/15 bg-bone/[0.03] px-4 py-2.5 font-sans text-xs font-medium text-bone/80 transition-colors hover:border-[#16BDEB]/50 hover:text-white"
                            >
                              <span>Live site</span>
                              <ArrowUpRightIcon size={13} className="text-[#16BDEB]" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
          </div>

          <div className="mt-16 flex justify-center">
            <Link to="/portfolio" className="btn btn-ghost">
              <span>View all {totalProjectsCount} projects</span>
              <span className="btn-dot">
                <ArrowRightIcon />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 6 — 04 HOW WE WORK (4-Step Grid)
      ══════════════════════════════════════════════════ */}
      <section aria-labelledby="process-heading" className="border-t border-bone/10 bg-ink-2 py-24 sm:py-32">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel index="04" label="How we work" />
              <h2 id="process-heading" className="mt-6 text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.96]">
                A clear process. <span className="serif-accent text-[#16BDEB]">No surprises.</span>
              </h2>
            </div>
            <p className="self-end text-bone/60 lg:col-span-4 lg:col-start-9">
              Fixed milestones, weekly staging demos and a single point of contact who actually writes code. You always know what is shipping and when.
            </p>
          </div>

          <div className="mt-16">
            <ol className="grid gap-px overflow-hidden rounded-3xl border border-bone/10 bg-bone/10 md:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, i) => (
                <motion.li
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative flex min-h-[340px] flex-col bg-ink-2 p-7 transition-colors duration-500 hover:bg-ink-3 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#16BDEB]">{step.num}</span>
                    <span className="chip !text-[0.72rem]">{step.duration}</span>
                  </div>
                  <h3 className="mt-auto pt-16 text-[clamp(2.4rem,3.4vw,3.2rem)] leading-none text-bone">
                    {step.title}
                    <span className="text-[#16BDEB]">.</span>
                  </h3>
                  <p className="eyebrow mt-4 text-bone/50">{step.subtitle}</p>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-bone/65">
                    {step.description}
                  </p>
                  <span
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-700 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 7 — 05 CLIENT WORDS (Executive Endorsement Stage)
      ══════════════════════════════════════════════════ */}
      <section
        aria-labelledby="testimonials-heading"
        className="relative overflow-hidden bg-[#F5F8FD] py-24 text-ink sm:py-32"
      >
        {/* Subtle Light Cyan/Blue Ambient Depth */}
        <div
          className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full opacity-60 blur-[130px]"
          style={{
            background:
              'radial-gradient(closest-side, rgba(22,189,235,0.12), rgba(35,100,216,0.08) 55%, transparent)',
          }}
          aria-hidden="true"
        />

        <div className="shell relative">
          {/* Header Row */}
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-slate-200/80 pb-10">
            <div>
              <SectionLabel index="05" label="Client words" tone="light" />
              <h2
                id="testimonials-heading"
                className="mt-5 font-display text-[clamp(2.3rem,4.4vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#070B14]"
              >
                Trusted by founders
                <br />
                and <span className="text-brand-gradient">directors.</span>
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-full border border-slate-200 bg-white px-4 py-1.5 font-mono text-xs font-medium text-slate-600 shadow-2xs" aria-live="polite">
                0{safeTestimonialIdx + 1} / 0{activeTestimonials.length}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prevTestimonial}
                  aria-label="Previous testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-[#070B14] shadow-xs transition-all hover:border-transparent hover:bg-brand-gradient hover:text-white"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 12H4M10 6l-6 6 6 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={nextTestimonial}
                  aria-label="Next testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-[#070B14] shadow-xs transition-all hover:border-transparent hover:bg-brand-gradient hover:text-white"
                >
                  <ArrowRightIcon size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Executive Endorsement Stage Card */}
          <div className="mt-10 overflow-hidden rounded-[26px] border border-slate-200/90 bg-white shadow-[0_24px_65px_-20px_rgba(15,23,42,0.09)]">
            {/* Top Brand Accent Strip */}
            <div className="h-[3px] w-full bg-brand-gradient" aria-hidden="true" />

            <AnimatePresence mode="wait">
              <motion.figure
                key={currentTestimonial.author}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12"
              >
                {/* Quote Column (8 cols) */}
                <div className="flex flex-col justify-between gap-6 lg:col-span-8">
                  {/* Top Badges: Quote Icon + 5 Stars + Verified Tag */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-[#2364D8]">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M11.3 4.3C6.8 6.4 4.2 9.7 4 14.3V20h7v-7H7.4c.3-2.6 1.8-4.7 4.7-6.3l-.8-2.4Zm10.7 0c-4.5 2.1-7.1 5.4-7.3 10V20h7v-7h-3.6c.3-2.6 1.8-4.7 4.7-6.3l-.8-2.4Z" />
                      </svg>
                    </span>

                    <div className="flex items-center gap-0.5 text-[#2364D8]" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, sIdx) => (
                        <svg key={sIdx} width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>

                    <span className="rounded-full border border-blue-200/80 bg-blue-50/70 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2364D8]">
                      Verified Client Delivery
                    </span>
                  </div>

                  <blockquote>
                    <p className="font-display text-[clamp(1.32rem,2.2vw,1.95rem)] font-medium leading-[1.4] tracking-[-0.02em] text-[#070B14]">
                      “{currentTestimonial.quote}”
                    </p>
                  </blockquote>
                </div>

                {/* Author & Case Study Panel (4 cols) */}
                <figcaption className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200/80 bg-[#F7F9FD] p-6 lg:col-span-4">
                  <div className="flex items-center gap-4">
                    <div className="grid h-13 w-13 shrink-0 place-items-center rounded-full bg-brand-gradient px-3.5 py-3 font-display text-sm font-bold text-white shadow-brand-sm">
                      {currentTestimonial.initials}
                    </div>
                    <div>
                      <p className="font-display text-lg font-bold tracking-tight text-[#070B14]">
                        {currentTestimonial.author}
                      </p>
                      <p className="font-sans text-xs font-medium text-slate-600">
                        {currentTestimonial.role}
                      </p>
                      <p className="mt-0.5 font-sans text-xs text-slate-500">
                        {currentTestimonial.company}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-200/80 pt-5">
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Delivered Engagement
                    </p>
                    <p className="mt-1 font-sans text-xs font-semibold text-slate-700">
                      {currentTestimonial.engagement}
                    </p>

                    <Link
                      to={`/portfolio/${currentTestimonial.projectSlug}`}
                      className="mt-4 inline-flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-sans text-xs font-semibold text-[#2364D8] shadow-2xs transition-all hover:border-[#2364D8]/40 hover:bg-blue-50/50"
                    >
                      <span>View case study</span>
                      <ArrowUpRightIcon size={14} />
                    </Link>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Interactive Client Selector Strip */}
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Choose testimonial">
            {activeTestimonials.map((t, i) => {
              const isSelected = i === safeTestimonialIdx;
              return (
                <button
                  key={t.author}
                  type="button"
                  onClick={() => setActiveTestimonial(i)}
                  aria-pressed={isSelected}
                  aria-label={`Testimonial from ${t.author}`}
                  className={`group relative overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#2364D8]/35 bg-white shadow-md'
                      : 'border-slate-200/80 bg-white/60 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  {isSelected && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-[2.5px] bg-brand-gradient"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-[10px] font-bold transition-colors ${
                        isSelected
                          ? 'bg-brand-gradient text-white'
                          : 'bg-slate-200/80 text-slate-600 group-hover:bg-blue-100 group-hover:text-[#2364D8]'
                      }`}
                    >
                      {t.initials}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`truncate font-display text-xs font-bold ${
                          isSelected ? 'text-[#070B14]' : 'text-slate-700'
                        }`}
                      >
                        {t.author}
                      </p>
                      <p className="truncate font-sans text-[11px] text-slate-500">
                        {t.company}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 8 — 06 WHY APPZIO (Architectural Dark-Navy Bento Grid)
      ══════════════════════════════════════════════════ */}
      <section aria-labelledby="why-heading" className="relative overflow-hidden py-24 sm:py-32">
        {/* Subtle Ambient Cyan/Purple Lighting */}
        <div
          className="pointer-events-none absolute -left-32 top-24 h-[520px] w-[520px] rounded-full opacity-50 blur-[140px]"
          style={{
            background:
              'radial-gradient(closest-side, rgba(22,189,235,0.16), rgba(35,100,216,0.10) 50%, rgba(99,38,197,0.08) 75%, transparent)',
          }}
          aria-hidden="true"
        />

        <div className="shell relative">
          {/* Header Row */}
          <div className="grid items-end gap-8 border-b border-bone/10 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel index="06" label="Why APPZIO" />
              <h2
                id="why-heading"
                className="mt-5 font-display text-[clamp(2.35rem,4.5vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.035em] text-white"
              >
                A partner, not a{' '}
                <span className="text-brand-gradient-bright">vendor.</span>
              </h2>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end lg:text-right">
              <p className="max-w-md font-sans text-[0.98rem] leading-relaxed text-slate-300/85">
                Senior engineering rigor, complete intellectual property ownership, and deep UAE &amp; India business fluency — built for lasting partnerships.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2CE0FF] transition-colors hover:text-white"
              >
                <span>Start a partnership</span>
                <ArrowUpRightIcon size={14} />
              </Link>
            </div>
          </div>

          {/* Architectural Bento Grid */}
          <div className="mt-12 grid gap-4 md:grid-cols-6">
            {/* Flagship Card 01: 100% Code & IP Ownership (3 cols, 2 rows) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#16BDEB]/30 bg-gradient-to-br from-[#0E1830] via-[#0B1222] to-[#12102C] p-8 shadow-[0_28px_80px_-24px_rgba(22,189,235,0.22)] sm:p-10 md:col-span-3 md:row-span-2"
            >
              {/* Subtle Inner Grid & Corner Brand Aura */}
              <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-75 blur-[90px] transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(closest-side, rgba(22,189,235,0.32), rgba(35,100,216,0.22) 50%, rgba(99,38,197,0.18) 80%, transparent)',
                }}
                aria-hidden="true"
              />
              <span className="absolute inset-x-0 top-0 h-[3px] bg-brand-gradient" aria-hidden="true" />

              {/* Top Meta Row */}
              <div className="relative flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#16BDEB]/30 bg-[#16BDEB]/10 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2CE0FF]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2CE0FF]" />
                  01 · Full IP Ownership
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-bone/12 bg-ink/80 text-[#2CE0FF]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
              </div>

              {/* Monumental Gradient Metric */}
              <div className="relative my-8 sm:my-10">
                <p className="font-display text-[clamp(4.5rem,9vw,7.5rem)] font-extrabold leading-[0.86] tracking-[-0.055em] text-brand-gradient-bright">
                  100%
                </p>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                  Code &amp; IP Ownership
                </h3>
                <p className="mt-3 max-w-md font-sans text-[0.98rem] leading-[1.7] text-slate-300/90">
                  Upon final settlement, you own every repository, design system, and infrastructure credential. Zero vendor lock-in, zero recurring license royalties.
                </p>
              </div>

              {/* Bottom Handover Guarantees */}
              <div className="relative grid grid-cols-1 gap-2.5 border-t border-bone/12 pt-5 sm:grid-cols-3">
                {['Git Source Repos', 'Figma Design Files', 'Cloud Credentials'].map((item) => (
                  <div key={item} className="flex items-center gap-2 font-mono text-[11px] text-slate-200">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16BDEB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Card 02: Direct Senior Access */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-bone/12 bg-[#0C1324]/95 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#16BDEB]/45 hover:bg-[#101A30] md:col-span-3"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-bone/10 bg-[#070B14] text-[#16BDEB]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2CE0FF]">
                    Direct Engineer Access
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-400">02</span>
              </div>

              <div className="mt-7">
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  Talk directly to the builders
                </h3>
                <p className="mt-2.5 font-sans text-[0.94rem] leading-[1.68] text-slate-300/85">
                  Collaborate directly with the senior engineers and UI/UX architects writing your code — never middlemen relaying watered-down requirements.
                </p>
              </div>
            </motion.div>

            {/* Card 03: Built for the Region */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-bone/12 bg-[#0C1324]/95 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#2364D8]/55 hover:bg-[#101A30] md:col-span-3"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-bone/10 bg-[#070B14] text-[#3B82F6]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M2 12h20" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3B82F6]">
                    GCC &amp; India Compliance
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-400">03</span>
              </div>

              <div className="mt-7">
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  Built for regional commerce
                </h3>
                <p className="mt-2.5 font-sans text-[0.94rem] leading-[1.68] text-slate-300/85">
                  UAE FTA &amp; Saudi ZATCA VAT, Indian GST billing, bilingual English/Arabic RTL interfaces, and regional payment gateways are native to our workflow.
                </p>
              </div>
            </motion.div>

            {/* Card 04: Post-Launch Support */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-bone/12 bg-[#0C1324]/95 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#6326C5]/55 hover:bg-[#101A30] md:col-span-2"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-bone/10 bg-[#070B14] text-[#8B5CF6]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </span>
                <span className="font-mono text-xs text-slate-400">04</span>
              </div>

              <div className="mt-7">
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-white">
                  Support that outlasts launch
                </h3>
                <p className="mt-2.5 font-sans text-[0.93rem] leading-[1.68] text-slate-300/85">
                  Proactive monitoring, automated backups, security patches, and a dedicated engineer on call.
                </p>
              </div>
            </motion.div>

            {/* Card 05: Custom Engineering Craft (4 cols wide — balanced split interior) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-[24px] border border-bone/12 bg-[#0C1324]/95 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#16BDEB]/45 hover:bg-[#101A30] sm:flex-row sm:items-center md:col-span-4"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />

              <div className="max-w-md">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-bone/10 bg-[#070B14] text-[#2CE0FF]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </span>
                  <span className="font-mono text-xs text-[#2CE0FF]">05 · Zero Templates</span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  Bespoke craft, never bloated templates
                </h3>
                <p className="mt-2 font-sans text-[0.94rem] leading-[1.68] text-slate-300/85">
                  Every interface and backend service is engineered cleanly around your brand identity, operational speed, and security requirements.
                </p>
              </div>

              {/* Right Guarantee Tags */}
              <div className="flex shrink-0 flex-col gap-2.5 border-t border-bone/10 pt-5 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0">
                {[
                  { label: '95+ Core Web Vitals', dot: '#16BDEB' },
                  { label: 'Clean Type-Safe Code', dot: '#3B82F6' },
                  { label: 'Tailored Brand UX', dot: '#8B5CF6' },
                ].map((badge) => (
                  <div
                    key={badge.label}
                    className="inline-flex items-center gap-2.5 rounded-xl border border-bone/10 bg-[#070B14]/90 px-3.5 py-2 font-mono text-[11px] font-medium text-slate-200"
                  >
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: badge.dot }} />
                    <span>{badge.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 9 — 07 TECHNOLOGY (Executive Architecture Stack Matrix)
      ══════════════════════════════════════════════════ */}
      <section aria-labelledby="stack-heading" className="relative overflow-hidden border-t border-bone/10 py-24 sm:py-32">
        {/* Subtle Ambient Right Glow */}
        <div
          className="pointer-events-none absolute -right-32 bottom-10 h-[480px] w-[480px] rounded-full opacity-45 blur-[130px]"
          style={{
            background:
              'radial-gradient(closest-side, rgba(35,100,216,0.18), rgba(99,38,197,0.12) 55%, transparent)',
          }}
          aria-hidden="true"
        />

        <div className="shell relative grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Header Column (4 cols) */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionLabel index="07" label="Technology" />

              <h2
                id="stack-heading"
                className="mt-5 font-display text-[clamp(2.2rem,3.9vw,3.45rem)] font-bold leading-[1.06] tracking-[-0.035em] text-white"
              >
                Chosen for{' '}
                <span className="text-brand-gradient-bright">speed, security</span>{' '}
                and longevity.
              </h2>

              <p className="mt-5 font-sans text-[0.98rem] leading-[1.7] text-slate-300/85">
                Every framework in our production stack is battle-tested for type safety, rapid iteration, and long-term maintainability without vendor lock-in.
              </p>

              {/* Architectural Standard Summary Card */}
              <div className="mt-9 rounded-2xl border border-bone/10 bg-[#0B1221]/95 p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2CE0FF]">
                  Engineering Standards
                </p>
                <div className="mt-4 space-y-2.5 border-t border-bone/10 pt-4">
                  {[
                    'Strict TypeScript & Automated QA',
                    'Edge CDN Caching & SSL Encryption',
                    'Clean Modular API Architecture',
                  ].map((std) => (
                    <div key={std} className="flex items-center gap-2.5 font-sans text-xs text-slate-200">
                      <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#16BDEB]/15 text-[#2CE0FF]">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                      <span>{std}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right 2x2 Stack Architecture Cards (8 cols) */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {techRows.map((row, idx) => (
              <motion.div
                key={row.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-bone/12 bg-[#0C1324]/95 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#16BDEB]/45 hover:bg-[#101A30] sm:p-7"
              >
                <span
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="grid h-10 w-10 place-items-center rounded-xl border border-bone/10 bg-[#070B14]"
                      style={{ color: row.accent }}
                    >
                      <CapabilityIcon id={row.id === 'backend' ? 'software' : row.id === 'web' ? 'websites' : row.id} />
                    </span>
                    <span className="font-mono text-xs text-slate-400">{row.num}</span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-white">
                    {row.category}
                  </h3>
                  <p className="mt-1.5 font-sans text-xs text-slate-400">
                    {row.subtitle}
                  </p>
                </div>

                {/* Structured Technology Pills */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-bone/10 pt-5">
                  {row.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-bone/12 bg-[#070B14]/90 px-3 py-1.5 font-mono text-xs font-medium text-slate-200 transition-colors group-hover:border-bone/20 hover:!border-[#16BDEB]/60 hover:text-[#2CE0FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 10 — APPZIO BRAND GRADIENT CTA BAND
      ══════════════════════════════════════════════════ */}
      <CtaBand />
    </div>
  );
};

export default Home;
