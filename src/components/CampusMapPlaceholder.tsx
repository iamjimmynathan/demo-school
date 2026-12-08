import React from 'react';
import { CONTACT_PLACEHOLDERS } from '../data/schoolData';

export function CampusMapPlaceholder() {
  return (
    <div className="relative rounded-lg border border-[#E3DCCF] bg-[#FAF7F1] overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 bg-[#F1ECE1] border-b border-[#E3DCCF]">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#542438]">
          [Map &amp; Location Placeholder]
        </span>
        <span className="text-xs text-[#57545E]">Interactive Campus Plan</span>
      </div>

      {/* Architectural Site Plan SVG */}
      <div className="relative aspect-[16/10] w-full bg-[#FAF7F1] p-4 sm:p-6">
        <svg
          viewBox="0 0 640 380"
          className="w-full h-full"
          role="img"
          aria-label="Illustrative campus architectural site map placeholder for Northstar International Academy"
        >
          {/* Grid Background */}
          <rect width="640" height="380" fill="#FAF7F1" />
          <path
            d="M0 76 H640 M0 152 H640 M0 228 H640 M0 304 H640 M128 0 V380 M256 0 V380 M384 0 V380 M512 0 V380"
            stroke="#E3DCCF"
            strokeWidth="0.75"
          />

          {/* Access Road */}
          <path d="M0 326 H640" stroke="#D5CCB9" strokeWidth="20" />
          <path d="M0 326 H640" stroke="#FAF7F1" strokeWidth="1.5" strokeDasharray="8 8" />
          <text x="24" y="330" fill="#57545E" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
            NORTHSTAR CAMPUS WAY [PLACEHOLDER AVENUE]
          </text>

          {/* Central Lawn Quad */}
          <rect x="190" y="96" width="260" height="152" rx="6" fill="#E8EFE5" stroke="#B7C8B1" strokeWidth="1.2" />
          <text x="320" y="176" textAnchor="middle" fill="#3D5239" fontSize="12" fontWeight="600" fontFamily="Cormorant Garamond, Georgia, serif">
            Central Limestone Quad
          </text>

          {/* Main Academic Hall */}
          <rect x="210" y="34" width="220" height="44" rx="4" fill="#542438" />
          <text x="320" y="60" textAnchor="middle" fill="#FAF7F1" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            MAIN ACADEMY &amp; ADMISSIONS
          </text>

          {/* Science Wing */}
          <rect x="470" y="96" width="122" height="90" rx="4" fill="#FFFFFF" stroke="#542438" strokeWidth="1.5" />
          <text x="531" y="138" textAnchor="middle" fill="#25242A" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Science &amp;
          </text>
          <text x="531" y="152" textAnchor="middle" fill="#25242A" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Robotics Wing
          </text>

          {/* Library Atrium */}
          <rect x="48" y="96" width="122" height="90" rx="4" fill="#FFFFFF" stroke="#542438" strokeWidth="1.5" />
          <text x="109" y="144" textAnchor="middle" fill="#25242A" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Library Atrium
          </text>

          {/* Early Years & Arts */}
          <rect x="48" y="204" width="122" height="62" rx="4" fill="#F1ECE1" stroke="#C5A46D" strokeWidth="1.5" />
          <text x="109" y="239" textAnchor="middle" fill="#25242A" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Early Years Garden
          </text>

          <rect x="470" y="204" width="122" height="62" rx="4" fill="#F1ECE1" stroke="#C5A46D" strokeWidth="1.5" />
          <text x="531" y="239" textAnchor="middle" fill="#25242A" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Arts Conservatory
          </text>

          {/* Gatehouse Pin */}
          <circle cx="320" cy="306" r="10" fill="#542438" stroke="#C5A46D" strokeWidth="2.5" />
          <text x="320" y="286" textAnchor="middle" fill="#542438" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Main Visitor Gate
          </text>

          {/* Compass Rose */}
          <g transform="translate(592, 46)">
            <circle cx="0" cy="0" r="18" fill="#FFFFFF" stroke="#E3DCCF" strokeWidth="1" />
            <path d="M0 -12 L3 -2 L0 12 L-3 -2 Z" fill="#542438" />
            <text x="0" y="-14" textAnchor="middle" fill="#542438" fontSize="8" fontWeight="700">N</text>
          </g>
        </svg>
      </div>

      <div className="px-5 py-4 bg-white border-t border-[#E3DCCF] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#57545E]">
        <span>{CONTACT_PLACEHOLDERS.addressLines[0]}</span>
        <span className="font-medium text-[#542438]">Editable Campus Location Placeholder</span>
      </div>
    </div>
  );
}
