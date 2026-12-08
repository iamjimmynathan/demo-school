import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { NewsArticle } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

interface NewsModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export function NewsModal({ article, onClose }: NewsModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="news-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#25242A]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAF7F1] text-[#25242A] rounded-lg border border-[#E3DCCF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#FAF7F1]/95 backdrop-blur-sm border-b border-[#E3DCCF]">
          <div className="flex items-center gap-2 text-xs text-[#57545E] tabular-nums">
            <span className="font-semibold text-[#542438] uppercase tracking-wider">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E3DCCF] bg-white text-[#25242A] hover:bg-[#F1ECE1] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#F1ECE1]">
          <ResilientImage
            src={article.image}
            alt={article.imageAlt}
            className="w-full h-full object-cover"
            fallbackTitle={article.title}
          />
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          {article.eventMeta && (
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#9B7B45]">
              {article.eventMeta}
            </p>
          )}
          <h3 id="news-modal-title" className="font-serif text-2xl sm:text-3xl font-semibold leading-snug text-[#25242A]">
            {article.title}
          </h3>
          <p className="text-sm text-[#57545E]">{article.readTime}</p>

          <div className="pt-4 border-t border-[#E3DCCF] space-y-4 text-base leading-relaxed text-[#25242A]/90">
            {article.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#542438] hover:bg-[#3F1929] rounded-md transition-colors"
            >
              Close Article
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
