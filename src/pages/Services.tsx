import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionLabel } from '../components/common/SectionLabel';
import { CtaBand, ArrowUpRightIcon } from '../components/common/CtaBand';

const servicesList = [
  {
    id: 'websites',
    num: '01',
    title: 'Corporate websites',
    tagline: 'Brand-defining websites and portals that load in under a second and earn trust on first visit.',
    description:
      'Corporate portals, business websites and high-converting landing pages, designed around your positioning and engineered for speed, structured SEO and flawless responsiveness from phone to ultra-wide.',
    deliverables: [
      'Custom design system & typography',
      'Local & international SEO schemas',
      'Sub-second edge delivery',
      'WhatsApp & CRM lead routing',
      'Multi-language localization (English & Arabic)',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Cloudflare'],
  },
  {
    id: 'ecommerce',
    num: '02',
    title: 'E-commerce platforms',
    tagline: 'High-converting digital storefronts engineered for frictionless discovery and checkout.',
    description:
      'Modern commerce built for discovery and conversion: instant product search, catalogue filtering, abandoned-cart recovery, localised currencies and secure Stripe, Razorpay or GCC gateway checkout.',
    deliverables: [
      'Sub-second product search & filtering',
      'Multi-currency & localized checkout',
      'Stripe, Razorpay, Telr & Apple Pay setup',
      'Real-time warehouse stock & courier sync',
      'Automated WhatsApp order notifications',
    ],
    stack: ['Next.js Commerce', 'React', 'Node.js', 'PostgreSQL', 'Stripe'],
  },
  {
    id: 'mobile',
    num: '03',
    title: 'Mobile applications',
    tagline: 'Fluid native & cross-platform iOS and Android apps built for daily reliability.',
    description:
      'From wireframe to App Store and Play Store, we craft tactile mobile products in Flutter and native SDKs: 60fps interactions, offline-first caching, biometric security and real-time push pipelines.',
    deliverables: [
      'Unified iOS & Android codebase',
      'Offline-first local storage & sync',
      'Biometric login & tokenized auth',
      'Real-time chat & push notifications',
      'App Store & Play Store compliance',
    ],
    stack: ['Flutter', 'Dart', 'Swift', 'Kotlin', 'Firebase'],
  },
  {
    id: 'software',
    num: '04',
    title: 'Custom software',
    tagline: 'Bespoke cloud platforms, portals and operational dashboards tailored to your exact workflows.',
    description:
      'Off-the-shelf software forces compromise. We build customer portals, internal consoles and data dashboards around your exact operational logic with 100% source code and IP ownership.',
    deliverables: [
      'Multi-tenant SaaS & customer portals',
      'Role-based operational consoles (RBAC)',
      'Real-time KPI & analytics dashboards',
      'High-throughput REST & GraphQL APIs',
      '100% source code & IP handover',
    ],
    stack: ['Node.js', 'TypeScript', 'PHP / Laravel', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'erp',
    num: '05',
    title: 'ERP, billing & POS',
    tagline: 'Fast, tax-compliant point-of-sale and multi-branch invoicing built for retail & hospitality.',
    description:
      'Replace fragmented spreadsheets with one source of truth. Multi-branch inventory, POS terminals, supplier purchase orders and real-time financial reporting — compliant with UAE FTA, ZATCA and Indian GST.',
    deliverables: [
      'Touch-optimized retail & restaurant POS',
      'UAE VAT, ZATCA & Indian GST invoices',
      'Multi-branch stock reconciliation',
      'Barcode & thermal printer integration',
      'Direct WhatsApp & PDF invoice dispatch',
    ],
    stack: ['React', 'Electron', 'Node.js', 'PostgreSQL', 'ESC/POS'],
  },
  {
    id: 'desktop',
    num: '06',
    title: 'Desktop applications',
    tagline: 'Heavy-duty, offline-ready desktop software for Windows and macOS workstations.',
    description:
      'For mission-critical processes that need deep OS access, peripheral integration and zero reliance on cloud latency, we engineer desktop software with complete local database integrity and automatic cloud sync.',
    deliverables: [
      'Native Windows (.exe) & macOS (.dmg) apps',
      'Thermal printer, barcode & cash drawer SDKs',
      'Embedded high-speed local databases',
      'Offline-capable with auto cloud sync',
    ],
    stack: ['Electron', 'Flutter Desktop', 'Python', 'SQLite', 'Node.js'],
  },
  {
    id: 'delivery',
    num: '07',
    title: 'Delivery & automation suites',
    tagline: 'End-to-end fleet dispatch apps and automated business workflows that run 24/7.',
    description:
      'Synchronized customer ordering apps, driver GPS tracking apps, and WhatsApp/CRM automation bridges that cut turnaround times and eliminate repetitive manual coordination.',
    deliverables: [
      'Customer, driver & dispatcher apps',
      'Live GPS tracking & route optimization',
      'WhatsApp Cloud API status automation',
      'Digital proof-of-delivery capture',
    ],
    stack: ['Flutter', 'Google Maps API', 'WebSockets', 'Redis', 'PostGIS'],
  },
];

const faqs = [
  {
    q: 'Do we own the full source code and design files?',
    a: 'Yes — 100%. Upon final settlement, every repository, Figma file, database schema, and cloud credential is transferred directly to your accounts with zero lock-in or recurring royalties.',
  },
  {
    q: 'How long does a typical website or software project take?',
    a: 'A custom corporate website typically ships in 3–5 weeks. E-commerce platforms take 5–8 weeks, while custom mobile apps, ERP, or billing suites are delivered in phased milestones over 8–14 weeks with weekly staging demos.',
  },
  {
    q: 'Can you work with UAE, Saudi Arabia, and international requirements?',
    a: 'Absolutely. We regularly build bilingual English/Arabic RTL interfaces, UAE FTA & Saudi ZATCA VAT invoicing, Indian GST billing, and integrate regional payment gateways like Telr, PayTabs, Stripe, and Razorpay.',
  },
  {
    q: 'What happens after launch?',
    a: 'Every launch includes zero-downtime deployment, SSL, CDN, and technical SEO setup. We also offer flexible SLA maintenance plans covering monitoring, backups, security updates, and priority feature enhancements.',
  },
];

export const Services: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    document.title = 'Services — APPZIO';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-ink text-bone">
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="brand-ambient-glow pointer-events-none absolute -right-52 -top-40 h-[560px] w-[560px]"
          aria-hidden="true"
        />

        <div className="shell relative">
          <SectionLabel label="Services" />
          <h1 className="rise mt-8 max-w-[16ch] text-[clamp(3rem,8vw,8.2rem)] leading-[0.9] tracking-[-0.055em]">
            One studio,{' '}
            <span className="serif-accent text-brand-gradient-bright">every layer</span> of your digital business.
          </h1>
          <p className="rise mt-10 max-w-xl text-lg leading-relaxed text-bone/65" style={{ '--d': '140ms' } as React.CSSProperties}>
            From the website your customers see first to the billing system your team runs all day — designed, engineered and supported by the same people.
          </p>

          <nav aria-label="Services quick jump" className="rise mt-14 flex flex-wrap gap-2" style={{ '--d': '240ms' } as React.CSSProperties}>
            {servicesList.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(svc.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="chip transition-colors hover:border-[#16BDEB]/60 hover:text-bone"
              >
                <span className="mr-2 font-mono text-[0.65rem] text-[#16BDEB]">{svc.num}</span>
                {svc.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Detailed Services Editorial List */}
      <section className="pb-24">
        <div className="shell">
          {servicesList.map((svc) => (
            <article
              key={svc.id}
              id={svc.id}
              className="grid scroll-mt-28 gap-10 border-t border-bone/10 py-16 sm:py-20 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <p className="font-mono text-xs text-[#16BDEB]">{svc.num}</p>
                <h2 className="mt-5 text-[clamp(2.4rem,4.4vw,4rem)] leading-[0.98] text-bone">
                  {svc.title}
                </h2>
                <p className="serif-accent mt-5 text-2xl leading-snug text-bone/75">
                  {svc.tagline}
                </p>
              </div>

              <div className="lg:col-span-6 lg:col-start-7">
                <p className="text-lg leading-relaxed text-bone/70">{svc.description}</p>

                <div className="mt-10 grid gap-8 sm:grid-cols-2">
                  <div>
                    <p className="eyebrow text-bone/45">What you get</p>
                    <ul className="mt-4 space-y-2.5 text-[0.96rem] text-bone/85">
                      {svc.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-3">
                          <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#16BDEB]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="eyebrow text-bone/45">Typical stack</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {svc.stack.map((tech) => (
                        <span key={tech} className="chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-8">
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#16BDEB]"
                      >
                        <span className="link-underline">Discuss {svc.title.toLowerCase()}</span>
                        <ArrowUpRightIcon size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ Light Paper Band */}
      <section aria-labelledby="faq-heading" className="bg-paper py-24 text-ink sm:py-32">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel label="Common questions" tone="light" />
            <h2 id="faq-heading" className="mt-6 text-[clamp(2.4rem,4.5vw,4rem)] leading-[0.98] text-ink">
              Straight <span className="serif-accent text-brand-gradient">answers.</span>
            </h2>
          </div>

          <div className="lg:col-span-8">
            <ul className="border-t hairline-dark">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <li key={item.q} className="border-b hairline-dark">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="font-display text-xl sm:text-2xl tracking-tight text-ink">
                        {item.q}
                      </span>
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'rotate-45 border-[#2364D8] bg-brand-gradient text-white'
                            : 'border-ink/20 text-ink'
                        }`}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </button>
                    {isOpen && (
                      <p className="pb-7 max-w-2xl text-[1rem] leading-relaxed text-ink/70">
                        {item.a}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
};

export default Services;
