import React from 'react';
import { Link } from 'react-router-dom';
import { useWebsiteData } from '../context/WebsiteDataContext';
import { getAssetUrl } from '../utils/asset';
import { ArrowUpRightIcon } from './common/CtaBand';

export const Footer: React.FC = () => {
  const { settings } = useWebsiteData();
  const phoneDisplay = settings.contact_phone || '+91 95260 26636';
  const phoneClean = phoneDisplay.replace(/[^0-9]/g, '');
  const email = settings.contact_email || 'appzio@gmail.com';
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-bone/10 bg-ink pt-20 text-bone">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link to="/" aria-label="APPZIO home" className="inline-flex items-center">
              <img
                src={getAssetUrl('/logo-horizontal-white.png')}
                alt="APPZIO"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="mt-6 max-w-sm text-[0.96rem] leading-relaxed text-bone/60">
              Design-led software and web engineering studio building corporate websites, mobile applications, e-commerce and custom business systems.
            </p>
            <p className="mt-6 text-sm text-bone/50">
              <a href={`mailto:${email}`} className="link-underline text-bone/85 hover:text-[#16BDEB]">
                {email}
              </a>
            </p>
          </div>

          {/* 3 Editorial Link Columns */}
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="eyebrow mb-5 text-bone/45">Navigation</p>
              <ul className="space-y-3 text-[0.95rem] text-bone/75">
                <li>
                  <Link className="link-underline hover:text-bone" to="/">
                    Home
                  </Link>
                </li>
                <li>
                  <Link className="link-underline hover:text-bone" to="/portfolio">
                    Selected work
                  </Link>
                </li>
                <li>
                  <Link className="link-underline hover:text-bone" to="/services">
                    Services
                  </Link>
                </li>
                <li>
                  <Link className="link-underline hover:text-bone" to="/about">
                    About the studio
                  </Link>
                </li>
                <li>
                  <Link className="link-underline hover:text-bone" to="/contact">
                    Start a project
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="eyebrow mb-5 text-bone/45">Capabilities</p>
              <ul className="space-y-3 text-[0.95rem] text-bone/75">
                <li>
                  <Link className="link-underline hover:text-bone" to="/services">
                    Corporate websites
                  </Link>
                </li>
                <li>
                  <Link className="link-underline hover:text-bone" to="/services">
                    E-commerce platforms
                  </Link>
                </li>
                <li>
                  <Link className="link-underline hover:text-bone" to="/services">
                    Mobile applications
                  </Link>
                </li>
                <li>
                  <Link className="link-underline hover:text-bone" to="/services">
                    Custom software
                  </Link>
                </li>
                <li>
                  <Link className="link-underline hover:text-bone" to="/services">
                    ERP, billing &amp; POS
                  </Link>
                </li>
                <li>
                  <Link className="link-underline hover:text-bone" to="/services">
                    Desktop applications
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="eyebrow mb-5 text-bone/45">Connect</p>
              <ul className="space-y-3 text-[0.95rem] text-bone/75">
                <li>
                  <a
                    href={`https://wa.me/${phoneClean}?text=Hello%20APPZIO%2C%20I%20would%20like%20to%20discuss%20a%20new%20project.`}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline hover:text-bone"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={`tel:${phoneClean}`} className="link-underline hover:text-bone">
                    {phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={settings.social_linkedin || 'https://linkedin.com/company/appzio'}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 hover:text-bone"
                  >
                    <span className="link-underline">LinkedIn</span>
                    <ArrowUpRightIcon size={13} className="opacity-50 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
                <li>
                  <a
                    href={settings.social_instagram || 'https://instagram.com/appziodigital'}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 hover:text-bone"
                  >
                    <span className="link-underline">Instagram</span>
                    <ArrowUpRightIcon size={13} className="opacity-50 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
                <li>
                  <a
                    href={settings.social_github || 'https://github.com/appzio'}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 hover:text-bone"
                  >
                    <span className="link-underline">GitHub</span>
                    <ArrowUpRightIcon size={13} className="opacity-50 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-20 flex flex-col justify-between gap-3 border-t border-bone/10 py-7 text-sm text-bone/45 sm:flex-row">
          <p>© {year} APPZIO. All rights reserved.</p>
          <p>Headquartered in Kerala, India — delivering across the UAE, GCC &amp; worldwide.</p>
        </div>
      </div>

      {/* Monumental Architectural Watermark */}
      <p
        aria-hidden="true"
        className="pointer-events-none select-none text-center font-display text-[25vw] font-semibold leading-[0.72] tracking-[-0.06em] text-brand-gradient opacity-[0.06]"
      >
        APPZIO
      </p>
    </footer>
  );
};

export default Footer;
