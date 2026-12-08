import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  CORE_VALUES,
  FICTIONAL_HISTORY,
  IMAGES,
  LEADERSHIP_TEAM,
} from '../data/schoolData';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';
import { ResilientImage } from '../components/ResilientImage';

export function AboutPage() {
  return (
    <div>
      <PageBanner
        kicker="About Us"
        title="An Academy Shaped by Purpose, Scholarship, and Global Humanity"
        subtitle="Northstar International Academy is a fictional concept institution created by Quoll Digital Solutions to demonstrate dignified editorial storytelling for leading independent schools."
        currentPage="About Us"
      />

      {/* School Introduction */}
      <section className="py-16 lg:py-24 bg-[#FAF7F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeader
                kicker="School Introduction"
                title="Where Disciplined Inquiry Meets Creative Poise"
              />
              <div className="space-y-4 text-base leading-relaxed text-[#57545E] max-w-prose">
                <p>
                  At Northstar International Academy, every aspect of campus life—from sunlit
                  seminar rooms to quiet library mezzanines—is structured to honour young minds. We
                  believe genuine confidence grows from steady habits, deep reading, scientific
                  curiosity, and respectful dialogue across cultures.
                </p>
                <p>
                  Note: All institutional narratives, faculty profiles, and milestone descriptions on
                  this page are fictional sample content designed for concept demonstration only,
                  with zero claims of real-world accreditation or historical awards.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-lg overflow-hidden border border-[#E3DCCF] bg-[#F1ECE1]">
                <ResilientImage
                  src={IMAGES.libraryAtrium}
                  alt="Students studying quietly in the Northstar International Academy Library Atrium"
                  className="w-full h-full object-cover"
                  fallbackTitle="Northstar Library Atrium"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 lg:py-24 bg-white border-y border-[#E3DCCF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 sm:p-10 rounded-lg bg-[#FAF7F1] border border-[#E3DCCF] space-y-4">
              <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#9B7B45]">
                Our Vision
              </span>
              <h2 className="font-serif text-3xl font-semibold text-[#25242A]">
                Inspiring Thoughtful Citizens for an Interconnected World
              </h2>
              <p className="text-base leading-relaxed text-[#57545E]">
                To be an exemplary international school model where rigorous scholarship, ethical
                character, and creative imagination prepare every graduate to contribute wisely and
                compassionately in any global community.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-lg bg-[#542438] text-[#FAF7F1] space-y-4">
              <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A46D]">
                Our Mission
              </span>
              <h2 className="font-serif text-3xl font-semibold text-[#FAF7F1]">
                Cultivating Minds Through Attentive Mentorship &amp; Breadth
              </h2>
              <p className="text-base leading-relaxed text-[#FAF7F1]/85">
                To deliver a coherent Pre-K to Year 13 education rooted in small-group dialogue,
                hands-on scientific inquiry, the performing and visual arts, and steady personal
                discipline inside a welcoming multicultural community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 bg-[#FAF7F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Core Values"
            title="Six Principles Guiding Daily Campus Culture"
            subtitle="Our values shape classroom dialogue, faculty conduct, athletic sportsmanship, and how students care for one another."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((val) => (
              <div
                key={val.index}
                className="p-7 rounded-lg bg-white border border-[#E3DCCF] space-y-3"
              >
                <span className="block font-serif text-2xl font-semibold text-[#C5A46D] tabular-nums">
                  {val.index}.
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#25242A]">{val.title}</h3>
                <p className="text-sm leading-relaxed text-[#57545E]">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Educational Philosophy */}
      <section className="py-16 lg:py-24 bg-[#F1ECE1] border-y border-[#E3DCCF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            kicker="Educational Philosophy"
            title="Depth Over Speed, Dialogue Over Memorisation"
          />

          <div className="space-y-5 text-base sm:text-[1.0625rem] leading-relaxed text-[#25242A]/90">
            <p>
              Northstar’s educational philosophy rests on a simple conviction: students do their finest
              thinking when unhurried time, rich primary texts, and authentic laboratory materials come
              together under the guidance of inspiring teachers.
            </p>
            <p>
              Rather than isolating subjects into disconnected silos, faculty coordinate humanities,
              mathematics, natural sciences, and the studio arts so learners perceive how historical
              ideas, mathematical elegance, and ethical judgement illuminate one another.
            </p>
          </div>

          <blockquote className="py-6 border-y border-[#C5A46D]/60 font-serif italic text-2xl sm:text-3xl text-[#542438] leading-snug">
            “Discipline is never the enemy of creativity; it is the quiet structure that gives young
            imagination lasting form.”
          </blockquote>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Academic Leadership · Sample Profiles"
            title="Stewards of Our Learning Community"
            subtitle="Illustrative executive profiles showing how school leadership biographies can be structured."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Featured Head of School */}
            <article className="lg:col-span-6 rounded-lg border border-[#E3DCCF] bg-[#FAF7F1] overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 min-h-[260px] bg-[#F1ECE1]">
                <ResilientImage
                  src={LEADERSHIP_TEAM[0].portrait || IMAGES.headPortrait}
                  alt={LEADERSHIP_TEAM[0].name}
                  className="w-full h-full object-cover object-top"
                  fallbackTitle={LEADERSHIP_TEAM[0].name}
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9B7B45]">
                    {LEADERSHIP_TEAM[0].role}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#25242A]">
                    {LEADERSHIP_TEAM[0].name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#57545E]">
                    {LEADERSHIP_TEAM[0].bio}
                  </p>
                </div>
                <p className="pt-4 border-t border-[#E3DCCF] text-xs font-medium text-[#542438]">
                  Focus: {LEADERSHIP_TEAM[0].focus}
                </p>
              </div>
            </article>

            {/* Secondary Leadership Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 gap-6">
              {LEADERSHIP_TEAM.slice(1).map((leader) => (
                <article
                  key={leader.name}
                  className="p-6 sm:p-8 rounded-lg border border-[#E3DCCF] bg-[#FAF7F1] flex flex-col sm:flex-row items-start gap-6"
                >
                  <div className="w-16 h-16 rounded-md bg-[#542438] text-[#FAF7F1] flex items-center justify-center font-serif text-2xl font-semibold shrink-0">
                    {leader.initials}
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9B7B45]">
                      {leader.role}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#25242A]">
                      {leader.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#57545E]">{leader.bio}</p>
                    <p className="pt-2 text-xs font-medium text-[#542438]">
                      Focus: {leader.focus}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* History & Development */}
      <section className="py-16 lg:py-24 bg-[#FAF7F1] border-t border-[#E3DCCF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="History & Development · Fictional Concept Narrative"
            title="Phased Growth of the Northstar Campus Model"
            subtitle="Sample developmental chapters illustrating how an institution presents its architectural and academic evolution."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {FICTIONAL_HISTORY.map((item) => (
              <div
                key={item.phase}
                className="p-7 rounded-lg bg-white border border-[#E3DCCF] space-y-3"
              >
                <div className="flex items-center gap-2 text-xs text-[#9B7B45] font-semibold uppercase tracking-wider">
                  <span>{item.phase}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.year}</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#25242A]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#57545E]">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/academics"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#542438] hover:bg-[#3F1929] rounded-md transition-colors"
            >
              <span>Explore Academic Programmes</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#542438] border border-[#542438]/35 hover:bg-[#F1ECE1] rounded-md transition-colors"
            >
              <span>Admissions Overview</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
