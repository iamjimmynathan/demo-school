import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_PLACEHOLDERS } from '../data/schoolData';
import { NorthstarCrest } from './BrandMarks';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Academics', to: '/academics' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'School Life', to: '/school-life' },
  { label: 'News & Events', to: '/news' },
  { label: 'Contact Us', to: '/contact' },
];

export function Footer() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  return (
    <footer className="bg-[#25242A] text-[#FAF7F1] border-t border-[#C5A46D]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand & Introduction */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <NorthstarCrest className="w-10 h-10 shrink-0" light />
              <div>
                <span className="block font-serif text-xl font-semibold tracking-tight text-[#FAF7F1]">
                  Northstar International Academy
                </span>
                <span className="block text-xs tracking-[0.14em] uppercase text-[#C5A46D]">
                  Inspiring Minds. Building Futures.
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#FAF7F1]/75 max-w-sm">
              A fictional international private school concept created to demonstrate modern academic
              web architecture, editorial visual storytelling, and family-friendly admissions journeys.
            </p>
            <p className="text-xs leading-relaxed text-[#C5A46D]/90 border-t border-[#FAF7F1]/10 pt-4 max-w-sm">
              Concept Demonstration Notice: Northstar International Academy is a fictional school brand
              with editable sample content and placeholders.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A46D] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#FAF7F1]/80 hover:text-[#C5A46D] transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A46D] mb-4">
              Contact Placeholders
            </h3>
            <ul className="space-y-3.5 text-sm text-[#FAF7F1]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#C5A46D]">{CONTACT_PLACEHOLDERS.addressLabel}</span>
                  <span>{CONTACT_PLACEHOLDERS.addressLines[0]}, {CONTACT_PLACEHOLDERS.addressLines[1]}</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#C5A46D]">{CONTACT_PLACEHOLDERS.phoneLabel}</span>
                  <span className="tabular-nums">{CONTACT_PLACEHOLDERS.phoneValue}</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#C5A46D]">{CONTACT_PLACEHOLDERS.emailLabel}</span>
                  <span className="break-all">{CONTACT_PLACEHOLDERS.emailValue}</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Social Placeholders & Policies */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A46D] mb-4">
                Social Media Placeholders
              </h3>
              <div className="flex flex-wrap gap-2">
                {CONTACT_PLACEHOLDERS.socials.map((social) => (
                  <button
                    key={social.name}
                    type="button"
                    onClick={() =>
                      setSocialNotice(
                        `${social.name} (${social.handle}) is a social media placeholder ready to link to a live school profile.`
                      )
                    }
                    className="px-3 py-2 text-xs font-medium text-[#FAF7F1]/85 border border-[#FAF7F1]/20 rounded-md hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors whitespace-nowrap shrink-0"
                  >
                    {social.name}
                  </button>
                ))}
              </div>
              {socialNotice && (
                <p className="mt-2.5 text-xs text-[#C5A46D] leading-relaxed" role="status">
                  {socialNotice}
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-[#FAF7F1]/10">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A46D] mb-3">
                Governance & Policies
              </h3>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <Link to="/privacy" className="text-[#FAF7F1]/80 hover:text-[#C5A46D] transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="text-[#FAF7F1]/80 hover:text-[#C5A46D] transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Quoll Digital Solutions Attribution */}
        <div className="mt-14 pt-8 border-t border-[#FAF7F1]/12 flex flex-col items-start gap-3 text-xs text-[#FAF7F1]/65">
          <p>
            © {new Date().getFullYear()} Northstar International Academy (Concept Demonstration). All sample content for showcase purposes.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs sm:text-sm text-[#FAF7F1]/70">
              Designed &amp; Developed by
            </span>
            <a
              href="https://bit.ly/quoll-digital"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Quoll Digital Solutions (opens in a new tab)"
              className="inline-flex items-center justify-center rounded-md bg-[#162231] hover:bg-[#1E2E42] px-2.5 py-1 transition-colors shrink-0"
            >
              <img
                src="/assets/aistudio/media_1796739941424_59b31e55_9ee5740c.png"
                alt="Quoll Digital Solutions"
                className="h-6 w-auto max-w-full object-contain block"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
