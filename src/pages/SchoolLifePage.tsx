import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GalleryItem, SCHOOL_LIFE_ITEMS } from '../data/schoolData';
import { PageBanner } from '../components/PageBanner';
import { ResilientImage } from '../components/ResilientImage';
import { SectionHeader } from '../components/SectionHeader';

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Classrooms',
  'Science Labs',
  'Library',
  'Arts & Creativity',
  'Sports',
  'Campus & Activities',
];

function ArchitecturalFeaturePlate({ item }: { item: GalleryItem }) {
  const isSports = item.category === 'Sports';

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#542438] via-[#3F1929] to-[#25242A] p-8 flex flex-col justify-between text-[#FAF7F1]">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#C5A46D]">
        <span>{item.specLabel}</span>
        <span>Campus Showcase</span>
      </div>

      <svg
        viewBox="0 0 320 140"
        className="w-full max-w-[260px] mx-auto my-2 opacity-90"
        aria-hidden="true"
      >
        {isSports ? (
          <>
            <rect x="20" y="20" width="280" height="100" rx="50" stroke="#C5A46D" strokeWidth="1.5" fill="none" />
            <rect x="36" y="34" width="248" height="72" rx="36" stroke="#FAF7F1" strokeOpacity="0.4" strokeWidth="1" fill="none" />
            <line x1="160" y1="34" x2="160" y2="106" stroke="#C5A46D" strokeOpacity="0.6" strokeWidth="1" />
            <circle cx="160" cy="70" r="14" stroke="#C5A46D" strokeWidth="1.2" fill="none" />
          </>
        ) : (
          <>
            <circle cx="160" cy="70" r="46" stroke="#C5A46D" strokeWidth="1.25" fill="none" />
            <circle cx="160" cy="70" r="30" stroke="#FAF7F1" strokeOpacity="0.35" strokeWidth="1" fill="none" />
            <path d="M160 18 L166 64 L212 70 L166 76 L160 122 L154 76 L108 70 L154 64 Z" fill="#C5A46D" fillOpacity="0.85" />
          </>
        )}
      </svg>

      <div className="border-t border-[#FAF7F1]/15 pt-3">
        <p className="font-serif text-xl font-semibold text-[#FAF7F1]">{item.title}</p>
        <p className="text-xs text-[#FAF7F1]/75 mt-1">{item.specDetail}</p>
      </div>
    </div>
  );
}

export function SchoolLifePage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? SCHOOL_LIFE_ITEMS
      : SCHOOL_LIFE_ITEMS.filter((item) => item.category === selectedCategory);

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  return (
    <div>
      <PageBanner
        kicker="School Life"
        title="Vibrant Community Beyond Every Classroom Wall"
        subtitle="Explore classrooms, science laboratories, our library atrium, sports grounds, arts studios, and student societies."
        currentPage="School Life"
      />

      <section className="py-16 lg:py-24 bg-[#FAF7F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeader
              kicker="Campus & Facilities Gallery"
              title="Spaces & Traditions of Daily Academy Life"
              subtitle="Filter by campus area and select any card to inspect full architectural and educational details."
            />
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter school life gallery"
            className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-[#E3DCCF]"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#542438] text-white'
                      : 'bg-white text-[#25242A] border border-[#E3DCCF] hover:bg-[#F1ECE1]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className="group bg-white rounded-lg border border-[#E3DCCF] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1ECE1]">
                    {item.image ? (
                      <ResilientImage
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        fallbackTitle={item.title}
                      />
                    ) : (
                      <ArchitecturalFeaturePlate item={item} />
                    )}
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Inspect ${item.title}`}
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#25242A]/85 text-[#FAF7F1] hover:bg-[#542438] rounded-md transition-colors"
                    >
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Inspect</span>
                    </button>
                  </div>

                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-[#57545E]">
                      <span className="font-semibold text-[#542438]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.subtitle}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#25242A]">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-[#57545E]">{item.description}</p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#FAF7F1]/60 border-t border-[#E3DCCF] text-xs text-[#57545E]">
                  <span className="font-semibold text-[#9B7B45]">{item.specLabel}: </span>
                  <span>{item.specDetail}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#25242A]/85 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#FAF7F1] rounded-lg border border-[#E3DCCF] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#E3DCCF]">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#542438]">
                {activeLightboxItem.category} · {activeLightboxItem.subtitle}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery preview"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#E3DCCF] hover:bg-[#F1ECE1]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full bg-[#25242A]">
              {activeLightboxItem.image ? (
                <ResilientImage
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.imageAlt || activeLightboxItem.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={activeLightboxItem.title}
                />
              ) : (
                <ArchitecturalFeaturePlate item={activeLightboxItem} />
              )}
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h3 id="lightbox-title" className="font-serif text-2xl sm:text-3xl font-semibold text-[#25242A]">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#57545E]">
                  {activeLightboxItem.description}
                </p>
              </div>

              {filteredItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Previous campus facility"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#E3DCCF] bg-white hover:bg-[#F1ECE1]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % filteredItems.length
                      )
                    }
                    aria-label="Next campus facility"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#E3DCCF] bg-white hover:bg-[#F1ECE1]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
