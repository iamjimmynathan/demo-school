import React, { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { SchoolLifePage } from './pages/SchoolLifePage';
import { NewsPage } from './pages/NewsPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <section className="py-24 bg-[#FAF7F1]">
      <div className="max-w-xl mx-auto px-4 text-center space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9B7B45]">
          Page Not Found
        </p>
        <h1 className="font-serif text-4xl font-semibold text-[#25242A]">
          We Could Not Locate That Page
        </h1>
        <p className="text-sm sm:text-base text-[#57545E]">
          Please return to the Northstar International Academy homepage or choose a section from
          the navigation menu above.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 text-sm font-semibold text-white bg-[#542438] hover:bg-[#3F1929] rounded-md transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}

function AnimatedRoutes() {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="animate-page-enter">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/academics" element={<AcademicsPage />} />
        <Route path="/admissions" element={<AdmissionsPage />} />
        <Route path="/school-life" element={<SchoolLifePage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<LegalPage mode="privacy" />} />
        <Route path="/terms" element={<LegalPage mode="terms" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="min-h-screen flex flex-col bg-[#FAF7F1] text-[#25242A]">
        <Navbar />
        <main className="flex-1">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
