import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
  currentPage: string;
}

export function PageBanner({ kicker, title, subtitle, currentPage }: PageBannerProps) {
  return (
    <section className="bg-[#542438] text-[#FAF7F1] border-b border-[#C5A46D]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#FAF7F1]/75 mb-6">
          <Link to="/" className="hover:text-[#C5A46D] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
          <span className="text-[#C5A46D] font-medium">{currentPage}</span>
        </nav>

        <div className="max-w-3xl">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A46D] mb-3">
            {kicker}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.1] tracking-tight text-[#FAF7F1]">
            {title}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#FAF7F1]/85 max-w-2xl">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
