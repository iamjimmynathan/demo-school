import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NorthstarCrest } from './BrandMarks';

const PRIMARY_NAV_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Academics', to: '/academics' },
  { label: 'School Life', to: '/school-life' },
  { label: 'News & Events', to: '/news' },
  { label: 'Contact Us', to: '/contact' },
];

const MOBILE_ALL_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Academics', to: '/academics' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'School Life', to: '/school-life' },
  { label: 'News & Events', to: '/news' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F1]/95 backdrop-blur-md border-b border-[#E3DCCF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:rounded-md"
          aria-label="Northstar International Academy — Home"
        >
          <NorthstarCrest className="w-8 h-8 lg:w-9 lg:h-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-serif text-lg sm:text-xl lg:text-[1.35rem] font-semibold tracking-tight text-[#25242A]">
            Northstar International Academy
          </span>
        </Link>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#25242A]"
        >
          {PRIMARY_NAV_LINKS.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`group relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#542438] font-semibold'
                    : 'text-[#25242A]/80 hover:text-[#542438]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#C5A46D] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/admissions"
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#542438] hover:bg-[#3F1929] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Admissions
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E3DCCF] bg-white text-[#25242A] hover:bg-[#F1ECE1] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#E3DCCF] bg-[#FAF7F1] px-4 sm:px-6 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E3DCCF]">
            {MOBILE_ALL_LINKS.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`min-h-[44px] flex items-center justify-between py-2.5 text-base font-medium transition-colors ${
                    isActive ? 'text-[#542438] font-semibold' : 'text-[#25242A] hover:text-[#542438]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-[#9B7B45] font-semibold">Current</span>}
                </Link>
              );
            })}
          </nav>
          <div className="mt-5 pt-4 border-t border-[#E3DCCF]">
            <Link
              to="/admissions#enquiry"
              className="w-full min-h-[44px] inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#542438] hover:bg-[#3F1929] rounded-md transition-colors"
            >
              Apply for Admission
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
