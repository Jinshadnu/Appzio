import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getAssetUrl } from '../utils/asset';
import { ArrowUpRightIcon } from './common/CtaBand';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Work', to: '/portfolio' },
    { label: 'Services', to: '/services' },
    { label: 'Studio', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  const isActive = (to: string) => {
    if (to === '/portfolio') {
      return location.pathname.startsWith('/portfolio') || location.pathname.startsWith('/work');
    }
    return location.pathname === to;
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isScrolled || mobileMenuOpen
            ? 'border-b border-bone/10 bg-ink/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6">
          {/* Official Appzio Brand Logo */}
          <Link
            to="/"
            aria-label="APPZIO home"
            className="relative z-10 inline-flex items-center gap-2.5 group"
          >
            <img
              src={getAssetUrl('/logo-horizontal-white.png')}
              alt="APPZIO"
              className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Desktop Center Navigation */}
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-full px-4 py-2 text-[0.92rem] transition-colors ${
                    active
                      ? 'bg-bone/10 text-bone font-medium'
                      : 'text-bone/70 hover:text-bone'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Status + Primary CTA */}
          <div className="hidden items-center gap-5 md:flex">
            <span className="hidden items-center gap-2 text-xs text-bone/60 lg:flex">
              <span className="live-dot" />
              Available for projects
            </span>
            <Link to="/contact" className="btn btn-primary !py-1.5 !text-[0.88rem]">
              <span>Start a project</span>
              <span className="btn-dot">
                <ArrowUpRightIcon />
              </span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-bone/15 text-bone transition-colors hover:border-[#16BDEB]/60 md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M4 8h16M4 16h16" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 md:hidden"
        >
          <nav className="flex flex-col gap-2">
            <Link
              to="/"
              className="border-b border-bone/10 py-4 font-display text-3xl tracking-tight text-bone hover:text-[#16BDEB]"
            >
              Home
            </Link>
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="border-b border-bone/10 py-4 font-display text-3xl tracking-tight text-bone hover:text-[#16BDEB]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="space-y-5">
            <p className="inline-flex items-center gap-2 text-xs text-bone/60">
              <span className="live-dot" />
              Available for new projects — UAE &amp; worldwide
            </p>
            <div>
              <Link to="/contact" className="btn btn-primary w-full justify-between">
                <span>Start a project</span>
                <span className="btn-dot">
                  <ArrowUpRightIcon />
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
