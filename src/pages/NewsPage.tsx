import React, { useState } from 'react';
import { ArrowRight, Calendar, Info } from 'lucide-react';
import { NEWS_ARTICLES, NewsArticle } from '../data/schoolData';
import { PageBanner } from '../components/PageBanner';
import { ResilientImage } from '../components/ResilientImage';
import { NewsModal } from '../components/NewsModal';

const NEWS_CATEGORIES: Array<'All' | NewsArticle['category']> = [
  'All',
  'Academic',
  'Campus',
  'Arts & Sports',
  'Announcements',
];

export function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | NewsArticle['category']>('All');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const visibleArticles =
    selectedCategory === 'All'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <PageBanner
        kicker="News & Events"
        title="Campus Chronicle, Symposia & Community Calendar"
        subtitle="Sample stories and school event notices created to demonstrate newsroom and calendar interactions."
        currentPage="News & Events"
      />

      <section className="py-12 lg:py-20 bg-[#FAF7F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Explicit Demonstration Content Notice */}
          <div className="p-4 sm:p-5 rounded-lg bg-white border border-[#C5A46D]/60 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#542438] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-[#57545E] leading-relaxed">
              <strong className="font-semibold text-[#25242A]">Demonstration Content Notice:</strong>{' '}
              All articles, dates, and campus event announcements below are illustrative sample
              content prepared by Quoll Digital Solutions for concept showcase purposes.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter news and events"
            className="flex flex-wrap gap-2 pb-4 border-b border-[#E3DCCF]"
          >
            {NEWS_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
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

          {/* News Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-lg border border-[#E3DCCF] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1ECE1]">
                    <ResilientImage
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackTitle={article.title}
                    />
                  </div>
                  <div className="p-6 sm:p-8 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#57545E] tabular-nums">
                      <span className="font-semibold text-[#542438]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#9B7B45]" aria-hidden="true" />
                        {article.date}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold leading-snug text-[#25242A]">
                      {article.title}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-[#57545E]">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 pt-4 border-t border-[#E3DCCF]/70 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#542438] hover:text-[#3F1929] transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  {article.eventMeta && (
                    <span className="text-xs text-[#9B7B45] truncate">{article.eventMeta}</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <NewsModal article={activeArticle} onClose={() => setActiveArticle(null)} />
    </div>
  );
}
