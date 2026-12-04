import React, { useEffect, useState } from 'react';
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

const capabilities = [
  {
    id: 'websites',
    num: '01',
    title: 'Corporate websites',
    description:
      'Corporate portals, business websites and high-converting landing pages, designed around your positioning and engineered for speed, structured SEO and flawless responsiveness from phone to ultra-wide.',
    deliverables: [
      'Custom design system & typography',
      'Local & international SEO schemas',
      'Sub-second edge delivery',
      'WhatsApp & CRM lead routing',
    ],
  },
  {
    id: 'ecommerce',
    num: '02',
    title: 'E-commerce platforms',
    description:
      'Modern commerce built for discovery and conversion: instant product search, catalogue filtering, abandoned-cart recovery, localised currencies and secure Stripe, Razorpay or GCC gateway checkout.',
    deliverables: [
      'Instant catalogue search & filtering',
      'Multi-currency & regional gateways',
      'Express mobile checkout flows',
      'Live inventory & courier sync',
    ],
  },
  {
    id: 'mobile',
    num: '03',
    title: 'Mobile applications',
    description:
      'From wireframe to App Store and Play Store, we craft tactile mobile products in Flutter and native SDKs: 60fps interactions, offline-first caching, biometric auth and real-time push pipelines.',
    deliverables: [
      'Single-codebase iOS & Android apps',
      'Offline-first sync & caching',
      'Biometric auth & push pipelines',
      'Store review & publishing handled',
    ],
  },
  {
    id: 'software',
    num: '04',
    title: 'Custom software',
    description:
      'Off-the-shelf software forces compromise. We build customer portals, internal consoles and data dashboards around your exact operational logic with 100% source code and IP ownership.',
    deliverables: [
      'Multi-tenant SaaS & portals',
      'Role-based admin consoles',
      'REST & GraphQL microservices',
      'Full IP & source code handover',
    ],
  },
  {
    id: 'erp',
    num: '05',
    title: 'ERP, billing & POS',
    description:
      'Replace fragmented spreadsheets with one source of truth. Multi-branch inventory, POS terminals, supplier purchase orders and real-time financial reporting — compliant with UAE FTA, ZATCA and Indian GST.',
    deliverables: [
      'UAE VAT, ZATCA & Indian GST compliance',
      'Touch-ready retail & restaurant POS',
      'Multi-branch stock reconciliation',
      'PDF & WhatsApp invoice dispatch',
    ],
  },
  {
    id: 'desktop',
    num: '06',
    title: 'Desktop applications',
    description:
      'For mission-critical processes that need deep OS access, peripheral integration and zero reliance on cloud latency, we engineer desktop software for Windows and macOS with automatic cloud sync.',
    deliverables: [
      'Native Windows & macOS installers',
      'Thermal printer & barcode SDKs',
      'Offline-ready embedded databases',
      'Automatic background cloud sync',
    ],
  },
  {
    id: 'automation',
    num: '07',
    title: 'Automation & integrations',
    description:
      'Data pipelines, automated WhatsApp customer updates, CRM sync bridges and audit bots that run around the clock — saving hundreds of team hours every month.',
    deliverables: [
      'WhatsApp Cloud API workflows',
      'CRM, payment & shipping bridges',
      'Automated document generation',
      'Executive KPI & alert telemetry',
    ],
  },
  {
    id: 'redesign',
    num: '08',
    title: 'Redesign & maintenance',
    description:
      'We audit, re-architect and modernise legacy websites to current standards, then keep them healthy with Core Web Vitals tuning, security patches and zero-downtime migrations.',
    deliverables: [
      'Full UI/UX & speed overhaul',
      'Core Web Vitals 95+ tuning',
      'Zero-downtime server migrations',
      'Proactive SLA-backed support',
    ],
  },
];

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
    role: 'Executive Director',
    company: 'TEPHRA MEP Contracting, Dubai',
    projectSlug: 'tephra-ae',
  },
  {
    quote:
      'Working with Appzio transformed our literary catalog into a seamless online bookstore. Our readers love the effortless browsing, fast search, and clean reading aesthetic across both mobile and desktop.',
    author: 'Dr. Abdul Rahman Ghaf',
    role: 'Founder & Publisher',
    company: 'Ghaf Books & Media LLP',
    projectSlug: 'ghaf-books-media',
  },
  {
    quote:
      'Our Abu Dhabi clients needed a simple way to understand over thirty government typing and visa services. Appzio structured everything with clarity and integrated direct WhatsApp routing that doubled our daily enquiries.',
    author: 'Mohammed Mansoor',
    role: 'Managing Partner',
    company: 'Prime Time Typing Services, Abu Dhabi',
    projectSlug: 'prime-time-typing',
  },
  {
    quote:
      'Appzio captured the royal heritage of our bridal collections in a refined digital showcase. Every detail—from typography to mobile responsiveness—communicates luxury and trust.',
    author: 'Suhail Mikhael',
    role: 'Creative Director',
    company: 'Mikhael Gold & Diamonds, Kerala',
    projectSlug: 'mikhael-gold-diamonds',
  },
];

const techRows = [
  {
    category: 'Web',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'JavaScript'],
  },
  {
    category: 'Mobile',
    items: ['Flutter', 'Dart', 'Kotlin', 'Swift', 'Firebase'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'PHP / Laravel', 'PostgreSQL', 'MySQL', 'Redis', 'REST APIs'],
  },
  {
    category: 'Desktop & Ops',
    items: ['Electron', 'Flutter Desktop', 'SQLite', 'Docker', 'Cloudflare', 'CI/CD'],
  },
];

const featuredFallback = [
  {
    slug: 'tephra-ae',
    num: '01',
    category: 'Corporate website',
    location: 'Dubai, UAE',
    title: 'TEPHRA',
    headline: 'A corporate presence with the precision of the engineering behind it.',
    description:
      'A Swiss-inspired corporate portal presenting multi-discipline MEP contracting capabilities, local UAE SEO schemas and direct procurement routing.',
    url: 'tephra.ae',
    image: '/assets/projects/tephra-preview.png',
    accent: '#16BDEB',
    tags: ['Corporate SEO', 'Responsive UI', 'WhatsApp Routing'],
  },
  {
    slug: 'ghaf-books-media',
    num: '02',
    category: 'E-commerce platform',
    location: 'India & GCC',
    title: 'Ghaf Books & Media',
    headline: 'An editorial bookstore that honours the written word.',
    description:
      'An inviting literary commerce platform with dynamic catalogue filtering, multi-format editions and streamlined checkout built for fast discovery.',
    url: 'ghafbooksandmedia.com',
    image: '/assets/projects/ghafbooks-preview.png',
    accent: '#2364D8',
    tags: ['Next.js', 'E-commerce', 'Payment Gateway'],
  },
  {
    slug: 'prime-time-typing',
    num: '03',
    category: 'Business website',
    location: 'Abu Dhabi, UAE',
    title: 'Prime Time Typing',
    headline: '30+ government services, made simple to navigate.',
    description:
      'A bilingual English & Arabic business portal organising Tasheel, MOHRE, ICP and MOFA document services with instant WhatsApp consultation.',
    url: 'primetimetypingservice.com',
    image: '/assets/projects/primetime-preview.png',
    accent: '#6326C5',
    tags: ['Bilingual UI', 'UAE Local SEO', 'Lead Conversion'],
  },
  {
    slug: 'mikhael-gold-diamonds',
    num: '04',
    category: 'Luxury showcase',
    location: 'Kerala, India',
    title: 'Mikhael Gold & Diamonds',
    headline: 'Royal Kerala craftsmanship, translated into a refined digital showroom.',
    description:
      'A bespoke jewellery showcase pairing high-resolution bridal collections with editorial typography and direct boutique appointment booking.',
    url: 'mikhaelgold.com',
    image: '/assets/projects/mikhaelgold-preview.png',
    accent: '#16BDEB',
    tags: ['Luxury UI', 'Art Direction', 'Mobile Showroom'],
  },
  {
    slug: 'bestie-detergents',
    num: '05',
    category: 'FMCG brand website',
    location: 'Kerala, India',
    title: 'Bestie Detergents',
    headline: 'Experience the power of perfect clean, presented with modern brand polish.',
    description:
      'A fast-loading FMCG product showcase for laundry liquids, dishwash and floor cleaners with structured local SEO and direct distributor enquiry routing.',
    url: 'bestiedetergents.com',
    image: '/assets/projects/bestie-preview.webp',
    accent: '#2364D8',
    tags: ['FMCG Brand', 'WebP Performance', 'Distributor Enquiries'],
  },
  {
    slug: 'primetime-erp',
    num: '06',
    category: 'ERP & Billing Software',
    location: 'Abu Dhabi, UAE',
    title: 'Prime Time ERP',
    headline: 'Custom ERP & UAE VAT billing built for high-volume service operations.',
    description:
      'An end-to-end ERP suite unifying split-VAT invoicing, government fee ledgers, corporate credit accounts, staff tracking and real-time cash reconciliation.',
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

const heroShowcaseItems = [
  {
    slug: 'tephra-ae',
    label: 'TEPHRA',
    category: 'Corporate Portal · Dubai, UAE',
    url: 'tephra.ae',
    image: '/assets/projects/tephra-preview.png',
    metric: '99+ Core Web Vitals',
    accent: '#16BDEB',
  },
  {
    slug: 'bestie-detergents',
    label: 'Bestie',
    category: 'FMCG Brand · Kerala, India',
    url: 'bestiedetergents.com',
    image: '/assets/projects/bestie-hero.jpg',
    metric: '5.0★ Brand Showcase',
    accent: '#2364D8',
    objectPosition: 'object-center',
  },
  {
    slug: 'ghaf-books-media',
    label: 'Ghaf Books',
    category: 'E-commerce · India & GCC',
    url: 'ghafbooksandmedia.com',
    image: '/assets/projects/ghafbooks-hero.png',
    metric: 'Instant Search & Checkout',
    accent: '#6326C5',
    objectPosition: 'object-center',
  },
  {
    slug: 'primetime-erp',
    label: 'Prime Time ERP',
    category: 'Enterprise ERP · Abu Dhabi, UAE',
    url: 'primetimeerp.appzio.net',
    image: '/assets/projects/apex-cover.png',
    metric: 'UAE FTA VAT Compliant',
    accent: '#16BDEB',
  },
];

export const Home: React.FC = () => {
  const { projects } = useWebsiteData();
  const [openCap, setOpenCap] = useState<string>('websites');
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);
  const [activeHeroIdx, setActiveHeroIdx] = useState<number>(0);
  const [heroPaused, setHeroPaused] = useState<boolean>(false);

  useEffect(() => {
    document.title = 'APPZIO — Digital Solutions That Move Your Business Forward';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (heroPaused) return;
    const timer = setInterval(() => {
      setActiveHeroIdx((prev) => (prev + 1) % heroShowcaseItems.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroPaused]);

  const activeHero = heroShowcaseItems[activeHeroIdx];
  const currentTestimonial = clientTestimonials[activeTestimonial];
  const totalProjectsCount = Math.max(projects.length, 7);

  const prevTestimonial = () =>
    setActiveTestimonial((i) => (i === 0 ? clientTestimonials.length - 1 : i - 1));
  const nextTestimonial = () =>
    setActiveTestimonial((i) => (i + 1) % clientTestimonials.length);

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
            className="h-full w-full scale-[1.02] object-cover object-center opacity-[0.44] saturate-[1.08]"
          />

          {/* 2. Calibrated Horizontal Transparency Gradient (Crisp left text contrast + visible center/right studio depth) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(7,11,20,0.90) 0%, rgba(7,11,20,0.74) 38%, rgba(7,11,20,0.52) 66%, rgba(7,11,20,0.80) 100%)',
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

          {/* Balanced 12-Column Executive Split */}
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Positioning, Headline, CTAs & Proof */}
            <div className="lg:col-span-6">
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

            {/* Right Column: Interactive Executive Showcase Stage */}
            <div
              className="rise relative lg:col-span-6"
              style={{ '--d': '300ms' } as React.CSSProperties}
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
            >
              {/* Luminous Border Wrapper */}
              <div className="relative rounded-[26px] border border-bone/12 bg-gradient-to-b from-ink-2/95 via-ink-2/85 to-ink/95 p-3 shadow-[0_35px_90px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-4">
                {/* Top Stage Meta Header */}
                <div className="mb-3 flex items-center justify-between px-2 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#16BDEB]" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone/55">
                      Featured Production Work
                    </span>
                  </div>
                  <span className="rounded-full border border-[#16BDEB]/25 bg-[#16BDEB]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#16BDEB]">
                    {activeHero.metric}
                  </span>
                </div>

                {/* Animated Browser Preview */}
                <Link
                  to={`/portfolio/${activeHero.slug}`}
                  aria-label={`View ${activeHero.label} case study`}
                  className="group block overflow-hidden rounded-2xl"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeHero.slug}
                      initial={{ opacity: 0, y: 10, scale: 0.99 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.99 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="img-zoom"
                    >
                      <BrowserFrame
                        url={activeHero.url}
                        src={activeHero.image}
                        alt={`${activeHero.label} — ${activeHero.category}`}
                        aspect="aspect-[16/10]"
                        objectPosition={activeHero.objectPosition || 'object-top'}
                        priority
                      />
                    </motion.div>
                  </AnimatePresence>
                </Link>

                {/* Active Project Caption Bar */}
                <div className="mt-4 flex items-center justify-between gap-4 px-2">
                  <div>
                    <p className="font-display text-lg font-semibold text-bone">
                      {activeHero.label}
                    </p>
                    <p className="text-xs text-bone/55">{activeHero.category}</p>
                  </div>
                  <Link
                    to={`/portfolio/${activeHero.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-bone/15 bg-bone/[0.04] px-3.5 py-1.5 text-xs font-medium text-bone transition-colors hover:border-[#16BDEB]/60 hover:text-[#16BDEB]"
                  >
                    <span>Case study</span>
                    <ArrowUpRightIcon size={13} />
                  </Link>
                </div>

                {/* Interactive Switcher Pills */}
                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-bone/10 pt-3.5 sm:grid-cols-4">
                  {heroShowcaseItems.map((item, idx) => {
                    const isActive = idx === activeHeroIdx;
                    return (
                      <button
                        key={item.slug}
                        type="button"
                        onClick={() => setActiveHeroIdx(idx)}
                        className={`relative overflow-hidden rounded-xl px-3 py-2 text-left transition-all ${
                          isActive
                            ? 'bg-bone/10 text-bone'
                            : 'bg-transparent text-bone/50 hover:bg-bone/[0.04] hover:text-bone/80'
                        }`}
                      >
                        <span className="block font-mono text-[9px] uppercase tracking-widest text-[#16BDEB]">
                          0{idx + 1}
                        </span>
                        <span className="mt-0.5 block truncate font-display text-xs font-medium">
                          {item.label}
                        </span>
                        {isActive && (
                          <span className="absolute inset-x-0 bottom-0 h-[2px] bg-brand-gradient" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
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

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Column (4 cols): Editorial Studio Visual & Positioning Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between lg:col-span-4"
            >
              <div className="group relative overflow-hidden rounded-3xl border border-bone/12 bg-ink-2 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.75)]">
                <div className="img-zoom relative aspect-[4/4.6] w-full overflow-hidden">
                  <img
                    src={getAssetUrl('/hero-team-hd2.jpg')}
                    alt="APPZIO Engineering & Design Studio"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                  {/* Refined Deep Navy Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                </div>

                {/* Top Badge */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-bone/15 bg-ink/75 px-3 py-1 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16BDEB]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-bone/85">
                    Kerala · UAE · GCC
                  </span>
                </div>

                {/* Bottom Studio Caption */}
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-bone/12 bg-ink/80 p-4 backdrop-blur-xl">
                  <p className="font-display text-sm font-semibold text-bone">
                    Senior Engineers on Every Call
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-bone/60">
                    Direct collaboration from architecture to deployment — zero middlemen, zero templates.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Column (8 cols): Crisp Executive Headline, Lead Copy + 3 Elevated Pillar Cards */}
            <div className="flex flex-col justify-between lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#16BDEB]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16BDEB]" />
                  Engineering Excellence · Business Impact
                </p>

                <h2 className="font-display text-[clamp(1.9rem,3.35vw,3.1rem)] font-bold leading-[1.16] tracking-[-0.03em] text-white">
                  We partner with ambitious businesses to build{' '}
                  <span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        'linear-gradient(115deg, #2CE0FF 0%, #3B82F6 50%, #8B5CF6 100%)',
                    }}
                  >
                    digital assets that elevate reputation and accelerate growth.
                  </span>
                </h2>

                <p className="mt-5 max-w-2xl font-sans text-[1.02rem] leading-[1.75] text-slate-300/90 sm:text-[1.1rem]">
                  We don’t just write code. Every architecture, interface, and workflow we engineer is measured by real commercial outcomes — qualified enquiries, higher conversions, and operational hours returned to your team.
                </p>
              </motion.div>

              {/* 3 Elevated Glassmorphic Pillar Cards */}
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    num: '01',
                    title: 'Design-led',
                    tag: 'UI/UX · Motion',
                    accent: '#16BDEB',
                    body: 'Refined visual hierarchy, considered motion, and modern interfaces that earn customer trust instantly.',
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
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
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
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
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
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
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0C1324]/95 p-6 shadow-lg transition-all duration-500 hover:-translate-y-1 hover:border-[#16BDEB]/45 hover:bg-[#101A30]"
                  >
                    {/* Hover Top Brand Line */}
                    <span
                      className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100"
                      aria-hidden="true"
                    />

                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-[#070B14] transition-colors group-hover:border-[#16BDEB]/40"
                          style={{ color: pillar.accent }}
                        >
                          {pillar.icon}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-slate-400">{pillar.num}</span>
                      </div>

                      <h3 className="mt-6 font-display text-[1.2rem] font-bold tracking-[-0.02em] text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 font-sans text-[0.92rem] leading-[1.65] text-slate-300/85">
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
          SECTION 4 — 02 CAPABILITIES (Light Paper Band + Interactive Accordion)
      ══════════════════════════════════════════════════ */}
      <section aria-labelledby="services-heading" className="bg-paper py-24 text-ink sm:py-32">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionLabel index="02" label="Capabilities" tone="light" />
              <h2 id="services-heading" className="mt-6 text-[clamp(2.6rem,5vw,4.8rem)] leading-[0.96] text-ink">
                Everything you need to{' '}
                <span className="serif-accent text-brand-gradient">grow</span> online.
              </h2>
              <p className="mt-6 max-w-sm text-ink/65">
                From your first impression to the systems running behind the counter — one team, one standard of craft.
              </p>
              <Link to="/services" className="btn btn-dark mt-9">
                <span>Explore services</span>
                <span className="btn-dot">
                  <ArrowUpRightIcon />
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ul className="border-t hairline-dark">
              {capabilities.map((cap) => {
                const isOpen = openCap === cap.id;
                return (
                  <li key={cap.id} className="border-b hairline-dark">
                    <h3 className="m-0">
                      <button
                        type="button"
                        onClick={() => setOpenCap(isOpen ? '' : cap.id)}
                        aria-expanded={isOpen}
                        aria-controls={`svc-panel-${cap.id}`}
                        className="group grid w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 text-left sm:grid-cols-[4.5rem_1fr_auto] sm:py-7"
                      >
                        <span className="font-mono text-xs text-[#2364D8] font-medium">
                          {cap.num}
                        </span>
                        <span className="font-display text-[clamp(1.6rem,3.2vw,2.75rem)] leading-none tracking-[-0.035em] text-ink transition-transform duration-500 ease-out group-hover:translate-x-2">
                          {cap.title}
                        </span>
                        <span
                          className={`grid h-11 w-11 place-items-center rounded-full border transition-all duration-500 ${
                            isOpen
                              ? 'rotate-45 border-[#2364D8] bg-brand-gradient text-white'
                              : 'border-ink/20 text-ink group-hover:border-[#2364D8] group-hover:text-[#2364D8]'
                          }`}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                        </span>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={`svc-panel-${cap.id}`}
                        role="region"
                        aria-label={cap.title}
                        className="pb-9 sm:pl-[4.5rem]"
                      >
                        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr]">
                          <p className="max-w-xl text-[1.02rem] leading-relaxed text-ink/70">
                            {cap.description}
                          </p>
                          <ul className="grid gap-2.5 text-[0.94rem] text-ink/80">
                            {cap.deliverables.map((item) => (
                              <li key={item} className="flex items-start gap-3">
                                <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2364D8]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 5 — 03 SELECTED WORK (Alternating Browser Showcases)
      ══════════════════════════════════════════════════ */}
      <section aria-labelledby="work-heading" className="py-24 sm:py-36">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <SectionLabel index="03" label="Selected work" />
              <h2 id="work-heading" className="mt-6 text-[clamp(2.8rem,6.4vw,6.2rem)] leading-[0.94]">
                Work that{' '}
                <span className="serif-accent text-brand-gradient-bright">earns</span> trust.
              </h2>
            </div>
            <p className="max-w-sm text-bone/60">
              Corporate portals, commerce, luxury retail and enterprise software — built for clients in Dubai, Abu Dhabi and Kerala.
            </p>
          </div>

          <div className="mt-20 space-y-28 sm:space-y-36">
            {featuredFallback.map((work, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <motion.article
                  key={work.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative"
                >
                  <Link
                    to={`/portfolio/${work.slug}`}
                    aria-label={`${work.title} — ${work.category} case study`}
                    className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                  >
                    {/* Browser Frame Side */}
                    <div className={`relative lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                      <div
                        className="pointer-events-none absolute -inset-10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                        style={{
                          background: `radial-gradient(closest-side, ${work.accent}33, transparent)`,
                        }}
                        aria-hidden="true"
                      />
                      <div className="img-zoom relative">
                        <BrowserFrame url={work.url} src={work.image} alt={`${work.title} website`} />
                      </div>
                    </div>

                    {/* Editorial Copy Side */}
                    <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                      <p className="eyebrow flex items-center gap-3 text-bone/50">
                        <span style={{ color: work.accent }}>{work.num}</span>
                        <span>{work.category}</span>
                        <span className="h-px w-6 bg-bone/20" />
                        <span>{work.location}</span>
                      </p>

                      <h3 className="mt-5 text-[clamp(2.3rem,4.4vw,4.1rem)] leading-[0.98] text-bone transition-colors group-hover:text-[#16BDEB]">
                        {work.title}
                      </h3>

                      <p className="serif-accent mt-4 text-2xl leading-snug text-bone/80">
                        {work.headline}
                      </p>

                      <p className="mt-4 text-[0.96rem] leading-relaxed text-bone/60">
                        {work.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {work.tags.map((tag) => (
                          <span key={tag} className="chip">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-bone">
                        <span className="link-underline">View case study</span>
                        <ArrowUpRightIcon
                          size={15}
                          className="text-[#16BDEB] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-24 flex justify-center">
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
          SECTION 7 — 05 CLIENT WORDS (Light Paper Band + Interactive Slider)
      ══════════════════════════════════════════════════ */}
      <section aria-labelledby="testimonials-heading" className="bg-paper py-24 text-ink sm:py-32">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel index="05" label="Client words" tone="light" />
              <h2 id="testimonials-heading" className="mt-6 text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.96] text-ink">
                Trusted by founders
                <br />
                and <span className="serif-accent text-brand-gradient">directors.</span>
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <p className="font-mono text-sm text-ink/50" aria-live="polite">
                0{activeTestimonial + 1} / 0{clientTestimonials.length}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prevTestimonial}
                  aria-label="Previous testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:border-[#2364D8] hover:bg-[#2364D8] hover:text-white"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 12H4M10 6l-6 6 6 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={nextTestimonial}
                  aria-label="Next testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:border-[#2364D8] hover:bg-[#2364D8] hover:text-white"
                >
                  <ArrowRightIcon size={16} />
                </button>
              </div>
            </div>
          </div>

          <figure className="mt-16 grid gap-10 border-t hairline-dark pt-12 lg:grid-cols-12">
            <span
              aria-hidden="true"
              className="serif-accent text-brand-gradient -mt-6 text-[9rem] leading-none lg:col-span-1"
            >
              “
            </span>
            <blockquote className="lg:col-span-8">
              <p className="font-display text-[clamp(1.55rem,2.7vw,2.5rem)] font-normal leading-[1.22] tracking-[-0.025em] text-ink">
                {currentTestimonial.quote}
              </p>
            </blockquote>
            <figcaption className="flex flex-col justify-end gap-1 lg:col-span-3">
              <p className="text-lg font-medium text-ink">{currentTestimonial.author}</p>
              <p className="text-sm text-ink/60">{currentTestimonial.role}</p>
              <p className="text-sm text-ink/60">{currentTestimonial.company}</p>
              <Link
                to={`/portfolio/${currentTestimonial.projectSlug}`}
                className="link-underline mt-4 w-fit text-sm font-medium text-[#2364D8]"
              >
                View the project
              </Link>
            </figcaption>
          </figure>

          {/* Progress Bars Selector */}
          <div className="mt-14 flex gap-2" aria-label="Choose testimonial">
            {clientTestimonials.map((t, i) => (
              <button
                key={t.author}
                type="button"
                onClick={() => setActiveTestimonial(i)}
                aria-pressed={i === activeTestimonial}
                aria-label={`Testimonial from ${t.author}`}
                className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10"
              >
                <span
                  className={`block h-full origin-left bg-brand-gradient transition-transform duration-700 ${
                    i === activeTestimonial ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 8 — 06 WHY APPZIO (Asymmetric Bento Grid)
      ══════════════════════════════════════════════════ */}
      <section aria-labelledby="why-heading" className="py-24 sm:py-32">
        <div className="shell">
          <SectionLabel index="06" label="Why APPZIO" />
          <h2 id="why-heading" className="mt-6 max-w-4xl text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.96]">
            A partner, not a{' '}
            <span className="serif-accent text-brand-gradient-bright">vendor.</span>
          </h2>

          <div className="mt-16 grid gap-4 md:grid-cols-6">
            {/* Hero Brand Gradient Card (100% Ownership) */}
            <div
              className="relative overflow-hidden rounded-3xl p-8 text-white sm:p-10 md:col-span-3 md:row-span-2"
              style={{
                background: 'linear-gradient(135deg, #16BDEB 0%, #2364D8 52%, #6326C5 100%)',
              }}
            >
              <p className="font-display text-[clamp(5rem,12vw,10rem)] leading-[0.8] tracking-[-0.06em]">
                100%
              </p>
              <p className="mt-10 font-display text-3xl tracking-tight">
                100% code &amp; IP ownership
              </p>
              <p className="mt-3 max-w-sm text-white/85">
                On final settlement you own every line of code, design file and infrastructure credential. No lock-in, no royalties.
              </p>
            </div>

            <div className="rounded-3xl border border-bone/10 bg-ink-2 p-8 transition-colors duration-500 hover:border-[#16BDEB]/40 md:col-span-3">
              <span className="font-mono text-xs text-[#16BDEB]">02</span>
              <p className="mt-8 font-display text-2xl tracking-tight">
                Talk to the people building it
              </p>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-bone/60">
                You work directly with senior engineers and designers — not account managers relaying messages.
              </p>
            </div>

            <div className="rounded-3xl border border-bone/10 bg-ink-2 p-8 transition-colors duration-500 hover:border-[#2364D8]/50 md:col-span-3">
              <span className="font-mono text-xs text-[#16BDEB]">03</span>
              <p className="mt-8 font-display text-2xl tracking-tight">
                Built for the region
              </p>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-bone/60">
                UAE FTA and Saudi ZATCA VAT, Indian GST, bilingual Arabic/English interfaces and local hosting are familiar ground.
              </p>
            </div>

            <div className="rounded-3xl border border-bone/10 bg-ink-2 p-8 transition-colors duration-500 hover:border-[#6326C5]/50 md:col-span-2">
              <span className="font-mono text-xs text-[#16BDEB]">04</span>
              <p className="mt-8 font-display text-2xl tracking-tight">
                Support that outlasts launch
              </p>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-bone/60">
                Monitoring, backups, security patches and an engineer on call — so the product keeps performing after go-live.
              </p>
            </div>

            <div className="rounded-3xl border border-bone/10 bg-ink-2 p-8 transition-colors duration-500 hover:border-[#16BDEB]/40 md:col-span-4">
              <span className="font-mono text-xs text-[#16BDEB]">05</span>
              <p className="mt-8 font-display text-2xl tracking-tight">
                No templates, ever
              </p>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-bone/60">
                Every interface is designed around your operations and brand, then built on modern, maintainable stacks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 9 — 07 TECHNOLOGY
      ══════════════════════════════════════════════════ */}
      <section aria-labelledby="stack-heading" className="border-t border-bone/10 py-24 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel index="07" label="Technology" />
            <h2 id="stack-heading" className="mt-6 text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.02]">
              Chosen for speed, security and the long run.
            </h2>
          </div>

          <dl className="lg:col-span-8">
            {techRows.map((row) => (
              <div
                key={row.category}
                className="grid gap-3 border-b border-bone/10 py-6 first:border-t sm:grid-cols-[10rem_1fr]"
              >
                <dt className="eyebrow pt-2 text-bone/45">{row.category}</dt>
                <dd className="flex flex-wrap gap-x-2 gap-y-1 font-display text-[clamp(1.3rem,2.2vw,1.9rem)] tracking-tight text-bone/85">
                  {row.items.map((tech, idx) => (
                    <span key={tech}>
                      {tech}
                      {idx < row.items.length - 1 && (
                        <span className="ml-2 text-[#16BDEB]/35">/</span>
                      )}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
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
