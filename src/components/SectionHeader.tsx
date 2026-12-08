import React from 'react';

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeader({
  kicker,
  title,
  subtitle,
  align = 'left',
  light = false,
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  const titleColor = light ? 'text-[#FAF7F1]' : 'text-[#25242A]';
  const subColor = light ? 'text-[#FAF7F1]/80' : 'text-[#57545E]';
  const kickerColor = light ? 'text-[#C5A46D]' : 'text-[#542438]';

  return (
    <div className={`flex flex-col max-w-2xl ${alignment}`}>
      {kicker && (
        <span
          className={`text-xs font-semibold uppercase tracking-[0.18em] mb-3 ${kickerColor}`}
        >
          {kicker}
        </span>
      )}
      <h2 className={`font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.14] tracking-tight ${titleColor}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base sm:text-[1.0625rem] leading-relaxed ${subColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
