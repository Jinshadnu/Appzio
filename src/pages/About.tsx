import React, { useEffect } from 'react';
import { SectionLabel } from '../components/common/SectionLabel';
import { CtaBand } from '../components/common/CtaBand';
import { getAssetUrl } from '../utils/asset';

const principles = [
  {
    num: '01',
    title: '100% code & IP ownership',
    body: 'On final settlement you own every line of code, design file and infrastructure credential. No lock-in, no royalties.',
  },
  {
    num: '02',
    title: 'Talk to the people building it',
    body: 'You work directly with senior engineers and designers — not account managers relaying messages.',
  },
  {
    num: '03',
    title: 'Built for the region',
    body: 'UAE FTA and Saudi ZATCA VAT, Indian GST, bilingual Arabic/English interfaces and local hosting are familiar ground.',
  },
  {
    num: '04',
    title: 'Support that outlasts launch',
    body: 'Monitoring, backups, security patches and an engineer on call — so the product keeps performing after go-live.',
  },
  {
    num: '05',
    title: 'No templates, ever',
    body: 'Every interface is designed around your operations and brand, then built on modern, maintainable stacks.',
  },
];

export const About: React.FC = () => {
  useEffect(() => {
    document.title = 'About the Studio — APPZIO';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-ink text-bone">
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="brand-ambient-glow pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px]"
          aria-hidden="true"
        />

        <div className="shell relative">
          <SectionLabel label="The studio" />
          <h1 className="rise mt-8 max-w-[16ch] text-[clamp(3rem,8vw,8.2rem)] leading-[0.9] tracking-[-0.055em]">
            We believe every great idea deserves{' '}
            <span className="serif-accent text-brand-gradient-bright">powerful</span> technology.
          </h1>
          <p className="rise mt-10 max-w-2xl text-lg leading-relaxed text-bone/65" style={{ '--d': '140ms' } as React.CSSProperties}>
            APPZIO is a design-led software and web engineering studio headquartered in Kerala, India — partnering with ambitious businesses across the UAE, Saudi Arabia, Qatar and worldwide.
          </p>
        </div>
      </section>

      {/* Studio Visual & Editorial Mission/Vision */}
      <section className="pb-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-bone/10 bg-ink-2">
              <img
                src={getAssetUrl('/hero-team-hd2.jpg')}
                alt="APPZIO Engineering Team"
                className="h-[420px] w-full object-cover object-center sm:h-[480px]"
              />
            </div>
          </div>

          <div className="space-y-8 lg:col-span-6">
            <div className="rounded-3xl border border-bone/10 bg-ink-2 p-8 sm:p-10">
              <p className="eyebrow text-[#16BDEB]">Our mission</p>
              <h2 className="mt-4 text-2xl sm:text-3xl text-bone">
                Empowering businesses with reliable, scalable software.
              </h2>
              <p className="mt-4 text-[0.96rem] leading-relaxed text-bone/65">
                To deliver resilient, production-grade digital software and web experiences that eliminate operational friction, elevate customer trust, and generate measurable commercial returns.
              </p>
            </div>

            <div className="rounded-3xl border border-bone/10 bg-ink-2 p-8 sm:p-10">
              <p className="eyebrow text-[#16BDEB]">Our vision</p>
              <h2 className="mt-4 text-2xl sm:text-3xl text-bone">
                The preferred technology partner for growing enterprises.
              </h2>
              <p className="mt-4 text-[0.96rem] leading-relaxed text-bone/65">
                To be recognized for engineering rigor, transparent client relationships, and dependable digital craftsmanship across the Middle East, India, and global markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principles List */}
      <section className="border-t border-bone/10 py-24 sm:py-32">
        <div className="shell">
          <SectionLabel index="01" label="How we operate" />
          <h2 className="mt-6 max-w-3xl text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.98]">
            Built on craftsmanship and{' '}
            <span className="serif-accent text-brand-gradient-bright">engineering</span> rigor.
          </h2>

          <ul className="mt-16">
            {principles.map((p) => (
              <li
                key={p.num}
                className="grid gap-4 border-b border-bone/10 py-8 first:border-t sm:grid-cols-[4rem_1fr_1.2fr]"
              >
                <span className="font-mono text-xs text-[#16BDEB]">{p.num}</span>
                <p className="font-display text-2xl tracking-tight text-bone">{p.title}</p>
                <p className="leading-relaxed text-bone/60">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Dual Location Cards */}
      <section className="pb-24 sm:pb-32">
        <div className="shell grid gap-4 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl border border-bone/10 bg-ink-2 p-8 sm:p-12">
            <div
              className="brand-ambient-glow pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 opacity-60"
              aria-hidden="true"
            />
            <p className="eyebrow text-bone/45">Headquarters</p>
            <p className="mt-16 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-none tracking-[-0.04em] text-bone">
              Kerala, India
            </p>
            <p className="mt-4 max-w-sm text-bone/60">
              Design, engineering and long-term support.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-bone/10 bg-ink-2 p-8 sm:p-12">
            <div
              className="brand-ambient-glow pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 opacity-60"
              aria-hidden="true"
            />
            <p className="eyebrow text-bone/45">Regional presence</p>
            <p className="mt-16 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-none tracking-[-0.04em] text-bone">
              United Arab Emirates
            </p>
            <p className="mt-4 max-w-sm text-bone/60">
              Serving clients in Dubai, Abu Dhabi, Saudi Arabia, Qatar and the wider GCC.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
};

export default About;
