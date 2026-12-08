import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { ACADEMIC_PROGRAMMES } from '../data/schoolData';
import { PageBanner } from '../components/PageBanner';
import { ResilientImage } from '../components/ResilientImage';

export function AcademicsPage() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      <PageBanner
        kicker="Academics"
        title="Coherent Scholarship from Early Discovery to University Readiness"
        subtitle="Explore our four interconnected divisions—each grounded in small-group mentorship, rich disciplinary depth, and balanced co-curricular growth."
        currentPage="Academics"
      />

      {/* Quick Division Navigation Bar */}
      <div className="bg-white border-b border-[#E3DCCF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9B7B45] mr-2">
            Divisions:
          </span>
          {ACADEMIC_PROGRAMMES.map((prog) => (
            <button
              key={prog.id}
              type="button"
              onClick={() => scrollToSection(prog.id)}
              className="px-3.5 py-2 text-xs sm:text-sm font-medium text-[#25242A] bg-[#FAF7F1] hover:bg-[#542438] hover:text-white border border-[#E3DCCF] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {prog.index}. {prog.title}
            </button>
          ))}
        </div>
      </div>

      {/* Programme Sections */}
      <div className="divide-y divide-[#E3DCCF]">
        {ACADEMIC_PROGRAMMES.map((prog, index) => {
          const isEven = index % 2 === 0;
          return (
            <section
              key={prog.id}
              id={prog.id}
              className={`py-16 lg:py-24 scroll-mt-24 ${isEven ? 'bg-[#FAF7F1]' : 'bg-white'}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  {/* Media Column */}
                  <div className={`lg:col-span-5 ${!isEven ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#E3DCCF] bg-[#F1ECE1]">
                      <ResilientImage
                        src={prog.image}
                        alt={prog.imageAlt}
                        className="w-full h-full object-cover"
                        fallbackTitle={prog.title}
                      />
                    </div>
                    <p className="mt-3 text-xs italic font-serif text-[#57545E]">
                      Fig. {prog.index} — {prog.title} ({prog.ages})
                    </p>
                  </div>

                  {/* Content Column */}
                  <div className={`lg:col-span-7 space-y-6 ${!isEven ? 'lg:order-1' : ''}`}>
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#57545E] tabular-nums mb-2">
                        <span className="font-semibold text-[#542438] uppercase tracking-wider">
                          Division {prog.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{prog.ages}</span>
                        <span aria-hidden="true">·</span>
                        <span>{prog.grades}</span>
                      </div>
                      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#25242A]">
                        {prog.title}
                      </h2>
                    </div>

                    <p className="text-base leading-relaxed text-[#25242A]/90 max-w-prose">
                      {prog.description}
                    </p>

                    {/* Curriculum Pillars */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                      {prog.curriculumPillars.map((pillar) => (
                        <div
                          key={pillar.label}
                          className={`p-4 rounded-md border border-[#E3DCCF] ${
                            isEven ? 'bg-white' : 'bg-[#FAF7F1]'
                          }`}
                        >
                          <h3 className="font-serif text-lg font-semibold text-[#542438]">
                            {pillar.label}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#57545E]">
                            {pillar.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Key Highlights */}
                    <div className="pt-2 space-y-2.5">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9B7B45]">
                        Key Programme Features
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                        {prog.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5 text-sm text-[#25242A]/90">
                            <Check className="w-4 h-4 text-[#542438] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3">
                      <Link
                        to="/admissions#enquiry"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#542438] hover:text-[#3F1929]"
                      >
                        <span>Enquire About {prog.title}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
