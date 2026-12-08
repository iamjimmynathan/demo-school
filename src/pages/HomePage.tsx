import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  ACADEMIC_PROGRAMMES,
  CONTACT_PLACEHOLDERS,
  IMAGES,
  NEWS_ARTICLES,
  NewsArticle,
  SCHOOL_LIFE_ITEMS,
  WHY_NORTHSTAR,
} from '../data/schoolData';
import { ResilientImage } from '../components/ResilientImage';
import { SectionHeader } from '../components/SectionHeader';
import { NewsModal } from '../components/NewsModal';
import { CampusMapPlaceholder } from '../components/CampusMapPlaceholder';

export function HomePage() {
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [activeFacilityIndex, setActiveFacilityIndex] = useState(0);

  const facilityHighlights = SCHOOL_LIFE_ITEMS.filter((item) => item.image).slice(0, 4);
  const selectedFacility = facilityHighlights[activeFacilityIndex] || facilityHighlights[0];

  return (
    <div>
      {/* 1. Large Campus Hero */}
      <section className="relative min-h-[78vh] lg:min-h-[84vh] flex items-end bg-[#25242A] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.campusHero}
            alt="Northstar International Academy sunlit limestone and glass campus courtyard"
            className="w-full h-full object-cover"
            priority
            fallbackTitle="Northstar International Academy"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#25242A]/92 via-[#25242A]/50 to-[#25242A]/20"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
              Northstar International Academy
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-white">
              Inspiring Minds. Building Futures.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#FAF7F1]/90 max-w-xl">
              An international learning community pairing disciplined scholarly inquiry with creative
              discovery, global perspective, and attentive mentorship from Early Years through Sixth Form.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/admissions#enquiry"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#542438] hover:bg-[#3F1929] rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#FAF7F1] border border-[#FAF7F1]/45 hover:border-[#C5A46D] hover:text-[#C5A46D] bg-[#25242A]/40 backdrop-blur-sm rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                <span>Explore Our School</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Operational Key Strip (Below Hero) */}
      <section className="bg-white border-b border-[#E3DCCF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E3DCCF]">
            <div className="py-6 sm:px-6 first:sm:pl-0">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9B7B45]">
                Academic Continuum
              </p>
              <p className="mt-1.5 font-serif text-xl font-semibold text-[#25242A] tabular-nums">
                Ages 3–18 · Pre-K to Year 13
              </p>
            </div>
            <div className="py-6 sm:px-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9B7B45]">
                Learning Environment
              </p>
              <p className="mt-1.5 font-serif text-xl font-semibold text-[#25242A] tabular-nums">
                14–16 Students per Seminar
              </p>
            </div>
            <div className="py-6 sm:px-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9B7B45]">
                Four Divisions
              </p>
              <p className="mt-1.5 font-serif text-xl font-semibold text-[#25242A]">
                Early Years to Extracurricular
              </p>
            </div>
            <div className="py-6 sm:px-6 last:sm:pr-0">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9B7B45]">
                Concept Showcase
              </p>
              <p className="mt-1.5 font-serif text-xl font-semibold text-[#25242A]">
                Quoll Digital Solutions Demo
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Welcome from the Head of School */}
      <section className="py-20 lg:py-28 bg-[#FAF7F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[380px] rounded-lg overflow-hidden border border-[#E3DCCF] bg-[#F1ECE1]">
                <ResilientImage
                  src={IMAGES.headPortrait}
                  alt="Dr. Eleanor Vance, Head of School (Sample Profile), standing inside the sunlit academy study"
                  className="w-full h-full object-cover object-top"
                  fallbackTitle="Dr. Eleanor Vance"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <SectionHeader
                kicker="Welcome from the Head of School"
                title="A Scholarly Home Built on Curiosity, Character, and Care"
              />

              <div className="space-y-4 text-base leading-relaxed text-[#25242A]/90 max-w-prose">
                <p className="first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-[#542438]">
                  Welcome to Northstar International Academy. Across every corridor and sunlit
                  courtyard, our purpose is clear: to cultivate disciplined thinkers who approach
                  learning with wonder, intellectual honesty, and generosity toward others.
                </p>
                <p>
                  From our youngest Early Years explorers to Senior scholars preparing for
                  international universities, every student is known personally by faculty mentors
                  who champion both rigorous habits of mind and creative expression.
                </p>
              </div>

              <blockquote className="py-5 border-y border-[#E3DCCF] font-serif italic text-xl sm:text-2xl text-[#542438] leading-snug max-w-xl">
                “True education teaches young people not merely what to answer, but how to question
                thoughtfully and lead with integrity.”
              </blockquote>

              <div>
                <p className="font-serif text-xl font-semibold text-[#25242A]">
                  Dr. Eleanor Vance
                </p>
                <p className="text-sm text-[#57545E]">
                  Head of School · Fictional Sample Leadership Profile
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. About the Academy */}
      <section className="py-20 lg:py-24 bg-white border-y border-[#E3DCCF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeader
                kicker="About the Academy"
                title="Tradition of Rigour, Outlook of Tomorrow"
                subtitle="Designed as an international private academy model, Northstar unites foundational literacy, scientific experimentation, multilingual fluency, and civic poise."
              />
              <p className="text-base leading-relaxed text-[#57545E]">
                Our curriculum avoids fragmented trends in favour of coherent progression. Students
                build deep knowledge year after year while engaging in laboratory inquiry, studio
                arts, and public dialogue.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#542438] hover:text-[#3F1929] transition-colors"
                >
                  <span>Read Our Mission &amp; Philosophy</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6">
              <div className="p-6 rounded-lg bg-[#FAF7F1] border border-[#E3DCCF]">
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#542438] tabular-nums">
                  1:6
                </p>
                <p className="mt-2 text-sm font-medium text-[#25242A]">Early Years Ratio</p>
                <p className="mt-1 text-xs text-[#57545E] leading-relaxed">
                  Dedicated homeroom educators supporting early language and curiosity.
                </p>
              </div>
              <div className="p-6 rounded-lg bg-[#FAF7F1] border border-[#E3DCCF]">
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#542438] tabular-nums">
                  30+
                </p>
                <p className="mt-2 text-sm font-medium text-[#25242A]">Co-Curricular Guilds</p>
                <p className="mt-1 text-xs text-[#57545E] leading-relaxed">
                  Orchestra, debate union, robotics, visual arts, and athletics.
                </p>
              </div>
              <div className="p-6 rounded-lg bg-[#FAF7F1] border border-[#E3DCCF]">
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#542438] tabular-nums">
                  4
                </p>
                <p className="mt-2 text-sm font-medium text-[#25242A]">Academic Divisions</p>
                <p className="mt-1 text-xs text-[#57545E] leading-relaxed">
                  Seamless progression from Pre-K through Senior graduation.
                </p>
              </div>
              <div className="p-6 rounded-lg bg-[#FAF7F1] border border-[#E3DCCF]">
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#542438] tabular-nums">
                  6
                </p>
                <p className="mt-2 text-sm font-medium text-[#25242A]">Foundational Values</p>
                <p className="mt-1 text-xs text-[#57545E] leading-relaxed">
                  Excellence, innovation, discipline, creativity, confidence, and global view.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Academic Programmes */}
      <section className="py-20 lg:py-28 bg-[#FAF7F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeader
              kicker="Academic Programmes"
              title="Structured Learning Across Every Stage"
              subtitle="Four interconnected pathways calibrated to each stage of cognitive, creative, and personal development."
            />
            <Link
              to="/academics"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#542438] border border-[#542438]/30 hover:bg-[#542438] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>All Programmes</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ACADEMIC_PROGRAMMES.map((prog) => (
              <article
                key={prog.id}
                className="group bg-white rounded-lg border border-[#E3DCCF] overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1ECE1]">
                  <ResilientImage
                    src={prog.image}
                    alt={prog.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackTitle={prog.title}
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#57545E] tabular-nums mb-2">
                      <span className="font-semibold text-[#9B7B45]">{prog.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{prog.ages}</span>
                      <span aria-hidden="true">·</span>
                      <span>{prog.grades}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#25242A]">
                      {prog.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#57545E]">
                      {prog.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E3DCCF]">
                    <Link
                      to={`/academics#${prog.id}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#542438] hover:text-[#3F1929] transition-colors"
                    >
                      <span>Explore {prog.title}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Northstar? */}
      <section className="py-20 lg:py-24 bg-[#F1ECE1] border-y border-[#E3DCCF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Why Choose Northstar"
            title="Distinctive Foundations for Lifelong Learning"
            subtitle="Every detail of the Northstar experience is purposefully designed to cultivate scholarship, poise, and global readiness."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_NORTHSTAR.map((item) => (
              <div
                key={item.number}
                className="p-7 rounded-lg bg-[#FAF7F1] border border-[#E3DCCF] flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif text-3xl font-semibold text-[#C5A46D] tabular-nums">
                    {item.number}.
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#25242A]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#57545E]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Campus & Facilities Showcase + 8. Student Life Highlights */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeader
              kicker="Campus, Facilities & Student Life"
              title="Spaces Crafted for Focus, Discovery, and Creative Expression"
              subtitle="Explore our library atrium, oak science laboratories, sunlit classrooms, and fine arts conservatory."
            />
            <Link
              to="/school-life"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#542438] hover:text-[#3F1929] whitespace-nowrap shrink-0"
            >
              <span>View Full School Life Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Interactive Facility Switcher */}
          <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Campus spaces">
            {facilityHighlights.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeFacilityIndex === idx}
                onClick={() => setActiveFacilityIndex(idx)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeFacilityIndex === idx
                    ? 'bg-[#542438] text-white'
                    : 'bg-[#FAF7F1] text-[#25242A] border border-[#E3DCCF] hover:bg-[#F1ECE1]'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-lg border border-[#E3DCCF] bg-[#FAF7F1] overflow-hidden">
            <div className="lg:col-span-8 aspect-[16/10] lg:aspect-auto lg:min-h-[420px] bg-[#F1ECE1]">
              <ResilientImage
                src={selectedFacility.image || IMAGES.libraryAtrium}
                alt={selectedFacility.imageAlt || selectedFacility.title}
                className="w-full h-full object-cover"
                fallbackTitle={selectedFacility.title}
              />
            </div>
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9B7B45]">
                  {selectedFacility.category}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#25242A]">
                  {selectedFacility.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#57545E]">
                  {selectedFacility.description}
                </p>
              </div>

              <div className="pt-5 border-t border-[#E3DCCF] space-y-4">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#542438]">
                    {selectedFacility.specLabel}
                  </span>
                  <span className="mt-1 block text-sm text-[#57545E]">
                    {selectedFacility.specDetail}
                  </span>
                </div>
                <Link
                  to="/school-life"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#542438] hover:text-[#3F1929]"
                >
                  <span>Explore Student Life &amp; Athletics</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Latest News & Announcements */}
      <section className="py-20 lg:py-28 bg-[#FAF7F1] border-t border-[#E3DCCF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeader
              kicker="Latest News & Events · Sample Demonstration Feed"
              title="Voices and Highlights from Campus"
              subtitle="Sample announcements and cultural notices illustrating how Northstar shares academic and community milestones."
            />
            <Link
              to="/news"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#542438] hover:text-[#3F1929] whitespace-nowrap shrink-0"
            >
              <span>All News &amp; Events</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {NEWS_ARTICLES.slice(0, 3).map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-lg border border-[#E3DCCF] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1ECE1]">
                    <ResilientImage
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackTitle={article.title}
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#57545E] tabular-nums">
                      <span className="font-semibold text-[#542438]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#9B7B45]" aria-hidden="true" />
                        {article.date}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold leading-snug text-[#25242A]">
                      {article.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#57545E]">{article.excerpt}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#E3DCCF]/70">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#542438] hover:text-[#3F1929] transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Admissions Information Band */}
      <section className="py-20 lg:py-24 bg-[#542438] text-[#FAF7F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionHeader
                kicker="Admissions"
                title="Begin Your Family’s Journey at Northstar"
                subtitle="We welcome thoughtful enquiries from families seeking an attentive, principled international education across Early Years, Primary, and Secondary divisions."
                light
              />
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/admissions#enquiry"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#25242A] bg-[#C5A46D] hover:bg-[#d4b682] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#FAF7F1] border border-[#FAF7F1]/40 hover:border-[#C5A46D] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Admissions Process &amp; FAQs</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-lg border border-[#FAF7F1]/20 bg-[#3F1929]/50">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C5A46D]">
                  Step 01
                </p>
                <p className="mt-1.5 font-serif text-lg font-semibold">Enquiry &amp; Tour</p>
                <p className="mt-1 text-xs text-[#FAF7F1]/80 leading-relaxed">
                  Connect with Admissions and preview classrooms in person or virtually.
                </p>
              </div>
              <div className="p-5 rounded-lg border border-[#FAF7F1]/20 bg-[#3F1929]/50">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C5A46D]">
                  Step 02
                </p>
                <p className="mt-1.5 font-serif text-lg font-semibold">Discovery &amp; Offer</p>
                <p className="mt-1 text-xs text-[#FAF7F1]/80 leading-relaxed">
                  Age-appropriate assessment, family dialogue, and placement onboarding.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Contact & Location Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeader
                kicker="Contact & Location"
                title="Visit or Reach Our Admissions Desk"
                subtitle="Editable placeholder contact details below show how live school contact channels and visiting hours appear."
              />

              <div className="space-y-4 pt-2 text-sm text-[#25242A]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#542438] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#9B7B45]">
                      {CONTACT_PLACEHOLDERS.addressLabel}
                    </span>
                    <span className="text-[#57545E]">
                      {CONTACT_PLACEHOLDERS.addressLines.join(' · ')}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#542438] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#9B7B45]">
                      {CONTACT_PLACEHOLDERS.phoneLabel}
                    </span>
                    <span className="text-[#57545E] tabular-nums">{CONTACT_PLACEHOLDERS.phoneValue}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#542438] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#9B7B45]">
                      {CONTACT_PLACEHOLDERS.emailLabel}
                    </span>
                    <span className="text-[#57545E]">{CONTACT_PLACEHOLDERS.emailValue}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#542438] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#9B7B45]">
                      Office Hours Placeholder
                    </span>
                    <span className="text-[#57545E] tabular-nums">
                      Monday – Friday, 07:45 – 16:30
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#542438] hover:bg-[#3F1929] rounded-md transition-colors"
                >
                  <span>Open Contact Enquiry Form</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <CampusMapPlaceholder />
            </div>
          </div>
        </div>
      </section>

      <NewsModal article={activeArticle} onClose={() => setActiveArticle(null)} />
    </div>
  );
}
