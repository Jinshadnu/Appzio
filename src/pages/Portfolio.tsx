import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useWebsiteData } from '../context/WebsiteDataContext';
import { BrowserFrame } from '../components/common/BrowserFrame';
import { SectionLabel } from '../components/common/SectionLabel';
import { CtaBand, ArrowUpRightIcon } from '../components/common/CtaBand';

export const Portfolio: React.FC = () => {
  const { projects } = useWebsiteData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    document.title = 'Selected Work — APPZIO';
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    'All',
    'Websites',
    'E-commerce',
    'Mobile Applications',
    'Software Solutions',
  ];

  const matchesCategoryFilter = (projectCat: string, filterCat: string) => {
    if (filterCat === 'All') return true;
    const p = projectCat.toLowerCase();
    const f = filterCat.toLowerCase();
    if (f === 'websites') return p.includes('website') && !p.includes('e-commerce');
    if (f === 'e-commerce') return p.includes('e-commerce') || p.includes('commerce') || p.includes('store');
    if (f === 'mobile applications') return p.includes('mobile') || p.includes('ios') || p.includes('android') || p.includes('flutter');
    if (f === 'software solutions') return p.includes('software') || p.includes('erp') || p.includes('billing') || p.includes('pos') || p.includes('saas') || p.includes('web app');
    return p.includes(f) || f.includes(p);
  };

  const filtered = projects.filter((p) => matchesCategoryFilter(p.category, selectedCategory));

  return (
    <div className="bg-ink text-bone">
      {/* Hero Header */}
      <section className="relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="brand-ambient-glow pointer-events-none absolute -right-40 -top-24 h-[560px] w-[560px]"
          aria-hidden="true"
        />

        <div className="shell relative">
          <SectionLabel label="Selected work" />
          <h1 className="rise mt-8 max-w-[15ch] text-[clamp(3rem,8vw,8.2rem)] leading-[0.9] tracking-[-0.055em]">
            Work that{' '}
            <span className="serif-accent text-brand-gradient-bright">earns</span> trust.
          </h1>
          <p className="rise mt-10 max-w-xl text-lg leading-relaxed text-bone/65" style={{ '--d': '140ms' } as React.CSSProperties}>
            Corporate portals, e-commerce platforms, luxury showcases and custom software — engineered for businesses across the UAE, GCC, India and worldwide.
          </p>

          {/* Category Filter Chips */}
          <div className="rise mt-12 flex flex-wrap gap-2" style={{ '--d': '220ms' } as React.CSSProperties}>
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-5 py-2 text-sm transition-all ${
                    active
                      ? 'bg-brand-gradient text-white font-medium shadow-brand-sm'
                      : 'border border-bone/15 text-bone/70 hover:border-[#16BDEB]/60 hover:text-bone'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Project Grid */}
      <section className="pb-28">
        <div className="shell">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-bone/10 bg-ink-2 p-16 text-center">
              <p className="font-display text-2xl text-bone">No projects in this category yet.</p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="btn btn-primary mt-6"
              >
                <span>Show all projects</span>
                <span className="btn-dot">
                  <ArrowUpRightIcon />
                </span>
              </button>
            </div>
          ) : (
            <div className="grid gap-x-10 gap-y-20 md:grid-cols-2">
              {filtered.map((project, idx) => {
                const cleanUrl = project.live_url
                  ? project.live_url.replace(/^https?:\/\//, '').replace(/\/$/, '')
                  : `${project.slug}.appzio.net`;
                return (
                  <article key={project.id} className="group">
                    <Link to={`/portfolio/${project.slug}`} className="block">
                      <div className="img-zoom relative">
                        <BrowserFrame
                          url={cleanUrl}
                          src={project.thumbnail || project.cover_image || '/assets/projects/tephra-preview.png'}
                          alt={project.title}
                        />
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-4">
                        <p className="eyebrow flex items-center gap-3 text-bone/50">
                          <span className="text-[#16BDEB]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{project.category}</span>
                        </p>
                        <ArrowUpRightIcon
                          size={16}
                          className="text-bone/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#16BDEB]"
                        />
                      </div>

                      <h2 className="mt-3 text-2xl sm:text-3xl text-bone transition-colors group-hover:text-[#16BDEB]">
                        {project.title}
                      </h2>

                      <p className="mt-2.5 text-[0.95rem] leading-relaxed text-bone/60">
                        {project.short_description}
                      </p>

                      {project.technologies && project.technologies.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span key={tech} className="chip !text-[0.72rem]">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </div>
  );
};

export default Portfolio;
