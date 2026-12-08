import React from 'react';
import { Link } from 'react-router-dom';
import { PageBanner } from '../components/PageBanner';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <div>
      <PageBanner
        kicker="Demonstration Governance"
        title={isPrivacy ? 'Privacy Policy (Concept Notice)' : 'Terms of Service (Concept Notice)'}
        subtitle="Information explaining how this Northstar International Academy concept demonstration handles user interactions."
        currentPage={isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
      />

      <section className="py-16 lg:py-24 bg-[#FAF7F1]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-base leading-relaxed text-[#25242A]/90">
          {isPrivacy ? (
            <>
              <h2 className="font-serif text-3xl font-semibold text-[#25242A]">
                Zero Data Collection in Demonstration Mode
              </h2>
              <p>
                Northstar International Academy is a fictional showcase website developed by{' '}
                <strong>Quoll Digital Solutions</strong> to illustrate school web design and frontend
                engineering capabilities.
              </p>
              <p>
                All enquiry forms on the Admissions and Contact pages validate inputs purely inside
                your browser and display local demonstration responses. No form entries, names,
                emails, or telephone numbers are transmitted to a remote server or stored in a
                database.
              </p>
              <p>
                When adapted for a live educational institution, this policy page should be updated
                to reflect the school’s data protection officer, regional student-data regulations,
                and verified admissions retention schedules.
              </p>
            </>
          ) : (
            <>
              <h2 className="font-serif text-3xl font-semibold text-[#25242A]">
                Concept Showcase Terms
              </h2>
              <p>
                This website represents a concept demonstration for a fictional private institution,
                Northstar International Academy, designed and built by{' '}
                <strong>Quoll Digital Solutions</strong>.
              </p>
              <p>
                All academic programmes, faculty profiles, news articles, campus schedules, and
                contact details are illustrative placeholders. Nothing on this website constitutes
                an offer of student enrolment, official accreditation, or a binding educational
                contract.
              </p>
            </>
          )}

          <div className="pt-6 border-t border-[#E3DCCF]">
            <Link
              to="/"
              className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white bg-[#542438] hover:bg-[#3F1929] rounded-md transition-colors"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
