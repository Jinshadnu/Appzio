import React from 'react';
import { Link } from 'react-router-dom';
import { useWebsiteData } from '../../context/WebsiteDataContext';

export const ArrowUpRightIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 15,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const ArrowRightIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 15,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export const WhatsAppSvg: React.FC<{ size?: number; className?: string }> = ({
  size = 16,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.36A9.93 9.93 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.08.8.82-3-.2-.31a8.22 8.22 0 1 1 6.96 3.84Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.55.12-.17.24-.64.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.17 3.68c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.07-.1-.23-.16-.47-.28Z" />
  </svg>
);

export const CtaBand: React.FC = () => {
  const { settings } = useWebsiteData();
  const phoneDisplay = settings.contact_phone || '+91 95260 26636';
  const phoneClean = phoneDisplay.replace(/[^0-9]/g, '');
  const email = settings.contact_email || 'appzio@gmail.com';

  return (
    <section
      className="relative overflow-hidden text-white"
      style={{
        background: 'linear-gradient(125deg, #16BDEB 0%, #2364D8 48%, #6326C5 100%)',
      }}
    >
      {/* Architectural Concentric Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full border border-white/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-20 h-[260px] w-[260px] rounded-full border border-white/20"
      />

      <div className="shell relative py-24 sm:py-32">
        <p className="eyebrow text-white/75">Have a project in mind?</p>
        <h2 className="mt-6 max-w-[14ch] text-[clamp(3rem,8vw,8rem)] leading-[0.9] tracking-[-0.055em] text-white">
          Ready to build something{' '}
          <span className="serif-accent text-white">meaningful?</span>
        </h2>

        <div className="mt-12 flex flex-col gap-10 border-t border-white/20 pt-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-white/85">
            Tell us what you are planning. An engineering lead replies within 24 business hours with a scope assessment and a recommended approach.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-dark">
              <span>Start a project</span>
              <span className="btn-dot">
                <ArrowUpRightIcon />
              </span>
            </Link>

            <a
              href={`https://wa.me/${phoneClean}?text=Hello%20APPZIO%2C%20I%20would%20like%20to%20discuss%20a%20new%20project.`}
              target="_blank"
              rel="noreferrer"
              className="btn border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
            >
              <span>WhatsApp us</span>
              <span className="btn-dot bg-white/15 text-white">
                <WhatsAppSvg />
              </span>
            </a>
          </div>
        </div>

        <p className="mt-10 text-sm text-white/75">
          Or write to{' '}
          <a href={`mailto:${email}`} className="link-underline font-medium text-white">
            {email}
          </a>
        </p>
      </div>
    </section>
  );
};
