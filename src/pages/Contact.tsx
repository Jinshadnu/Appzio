import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useWebsiteData } from '../context/WebsiteDataContext';
import { ArrowUpRightIcon, WhatsAppSvg } from '../components/common/CtaBand';

const serviceChoices = [
  'Website Development',
  'E-commerce Development',
  'Mobile Application',
  'Desktop Application',
  'ERP / Billing Software',
  'Custom Software',
  'Website Redesign',
  'Other',
];

const budgetChoices = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
  'Flexible',
];

export const Contact: React.FC = () => {
  const { settings } = useWebsiteData();

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    company_name: '',
    service_required: 'Website Development',
    estimated_budget: '$1,000 – $3,000',
    project_details: '',
    website_hp: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    document.title = 'Start a Project — APPZIO';
    window.scrollTo(0, 0);
  }, []);

  const phoneDisplay = settings.contact_phone || '+91 95260 26636';
  const phoneClean = phoneDisplay.replace(/[^0-9]/g, '');
  const emailDisplay = settings.contact_email || 'appzio@gmail.com';

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.full_name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMessage('Please enter your phone or WhatsApp number.');
      return;
    }

    setSubmitting(true);
    try {
      await api.submitEnquiry({
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        company_name: formData.company_name,
        service_required: formData.service_required,
        estimated_budget: formData.estimated_budget,
        project_description: formData.project_details,
        website_hp: formData.website_hp,
      });
      setSubmitted(true);
    } catch {
      try {
        const stored = JSON.parse(localStorage.getItem('appzio_enquiries') || '[]');
        stored.push({
          id: Date.now(),
          ...formData,
          created_at: new Date().toISOString(),
        });
        localStorage.setItem('appzio_enquiries', JSON.stringify(stored));
        setSubmitted(true);
      } catch {
        setErrorMessage('Failed to submit inquiry. Please reach out via WhatsApp or email.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-ink text-bone">
      <section className="relative overflow-hidden pb-28 pt-36 sm:pt-44">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="brand-ambient-glow pointer-events-none absolute -left-60 top-40 h-[600px] w-[600px]"
          aria-hidden="true"
        />

        <div className="shell relative grid gap-16 lg:grid-cols-12">
          {/* Left Column: Narrative & Direct Contact Channels */}
          <div className="lg:col-span-5">
            <p className="rise eyebrow flex items-center gap-3 text-bone/55">
              <span className="live-dot" />
              Available for new projects — UAE &amp; worldwide
            </p>

            <h1 className="rise mt-8 text-[clamp(3rem,6.6vw,6.4rem)] leading-[0.9] tracking-[-0.055em]" style={{ '--d': '80ms' } as React.CSSProperties}>
              Let’s build what’s{' '}
              <span className="serif-accent text-brand-gradient-bright">next.</span>
            </h1>

            <p className="rise mt-8 max-w-md text-lg leading-relaxed text-bone/65" style={{ '--d': '160ms' } as React.CSSProperties}>
              Share a few details about your project. Our engineering leads will come back with a clear scope assessment, an architecture recommendation and phased milestones.
            </p>

            <ul className="rise mt-12" style={{ '--d': '240ms' } as React.CSSProperties}>
              <li className="flex gap-5 border-b border-bone/10 py-6 first:border-t">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-bone/15 text-[#16BDEB]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </span>
                <div>
                  <p className="eyebrow text-bone/45">Email</p>
                  <div className="mt-1.5 text-[1.05rem] text-bone/90">
                    <a href={`mailto:${emailDisplay}`} className="link-underline hover:text-[#16BDEB]">
                      {emailDisplay}
                    </a>
                  </div>
                </div>
              </li>

              <li className="flex gap-5 border-b border-bone/10 py-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-bone/15 text-[#16BDEB]">
                  <WhatsAppSvg size={18} />
                </span>
                <div>
                  <p className="eyebrow text-bone/45">WhatsApp &amp; Phone</p>
                  <div className="mt-1.5 text-[1.05rem] text-bone/90">
                    <a
                      href={`https://wa.me/${phoneClean}?text=Hello%20APPZIO%2C%20I%20would%20like%20to%20discuss%20a%20project.`}
                      target="_blank"
                      rel="noreferrer"
                      className="link-underline hover:text-[#16BDEB]"
                    >
                      {phoneDisplay}
                    </a>
                  </div>
                </div>
              </li>

              <li className="flex gap-5 border-b border-bone/10 py-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-bone/15 text-[#16BDEB]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <div>
                  <p className="eyebrow text-bone/45">Locations</p>
                  <p className="mt-1.5 text-[1.02rem] text-bone/85">
                    Kerala, India — serving Dubai, Abu Dhabi, GCC &amp; worldwide
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right Column: Editorial Project Brief Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-3xl border border-bone/10 bg-ink-2 p-8 sm:p-12">
              {submitted ? (
                <div className="py-12 text-center space-y-5">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-gradient text-white">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <h2 className="font-display text-3xl text-bone">Brief received.</h2>
                  <p className="mx-auto max-w-md text-bone/65">
                    Thank you, {formData.full_name}. An APPZIO engineering lead will review your requirements and respond within 24 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        full_name: '',
                        email: '',
                        phone: '',
                        company_name: '',
                        service_required: 'Website Development',
                        estimated_budget: '$1,000 – $3,000',
                        project_details: '',
                        website_hp: '',
                      });
                    }}
                    className="btn btn-ghost mt-4"
                  >
                    <span>Send another brief</span>
                    <span className="btn-dot">
                      <ArrowUpRightIcon />
                    </span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                  {/* Honeypot */}
                  <input
                    type="text"
                    name="website_hp"
                    value={formData.website_hp}
                    onChange={handleChange}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid gap-8 sm:grid-cols-2">
                    <div>
                      <label htmlFor="full_name" className="field-label">
                        Full name *
                      </label>
                      <input
                        id="full_name"
                        name="full_name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={formData.full_name}
                        onChange={handleChange}
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="field-label">
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="field"
                      />
                    </div>
                  </div>

                  <div className="grid gap-8 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="field-label">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="+971 / +91 ..."
                        value={formData.phone}
                        onChange={handleChange}
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="company_name" className="field-label">
                        Company
                      </label>
                      <input
                        id="company_name"
                        name="company_name"
                        type="text"
                        placeholder="Company or brand name"
                        value={formData.company_name}
                        onChange={handleChange}
                        className="field"
                      />
                    </div>
                  </div>

                  {/* Service Pill Choices */}
                  <div>
                    <span className="field-label">What are we building?</span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {serviceChoices.map((service) => (
                        <label key={service} className="choice">
                          <input
                            type="radio"
                            name="service_required"
                            value={service}
                            checked={formData.service_required === service}
                            onChange={handleChange}
                          />
                          <span>{service}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Budget Pill Choices */}
                  <div>
                    <span className="field-label">Estimated budget</span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {budgetChoices.map((budget) => (
                        <label key={budget} className="choice">
                          <input
                            type="radio"
                            name="estimated_budget"
                            value={budget}
                            checked={formData.estimated_budget === budget}
                            onChange={handleChange}
                          />
                          <span>{budget}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="project_details" className="field-label">
                      Project details
                    </label>
                    <textarea
                      id="project_details"
                      name="project_details"
                      rows={4}
                      placeholder="Tell us about your goals, timeline, and any references..."
                      value={formData.project_details}
                      onChange={handleChange}
                      className="field resize-none"
                    />
                  </div>

                  {errorMessage && (
                    <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                      {errorMessage}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn btn-primary disabled:opacity-60"
                    >
                      <span>{submitting ? 'Sending brief...' : 'Start your project'}</span>
                      <span className="btn-dot">
                        <ArrowUpRightIcon />
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
