import React, { useState } from 'react';
import { AlertCircle, ArrowDown, CheckCircle2, ChevronDown, FileCheck2, RotateCcw } from 'lucide-react';
import {
  ADMISSION_STEPS,
  ADMISSIONS_FAQS,
  REQUIRED_DOCUMENTS,
} from '../data/schoolData';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';

interface EnquiryFormState {
  parentName: string;
  email: string;
  phone: string;
  studentName: string;
  programme: string;
  entryTerm: string;
  notes: string;
  demoAcknowledged: boolean;
}

const INITIAL_FORM: EnquiryFormState = {
  parentName: '',
  email: '',
  phone: '',
  studentName: '',
  programme: 'Primary Education (Ages 6–11)',
  entryTerm: 'September 2027',
  notes: '',
  demoAcknowledged: false,
};

export function AdmissionsPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormState, string>>>({});
  const [submittedData, setSubmittedData] = useState<EnquiryFormState | null>(null);

  const toggleDoc = (id: string) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToEnquiry = () => {
    const el = document.getElementById('enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof EnquiryFormState, string>> = {};
    if (form.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter the parent or guardian full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid telephone number (at least 7 digits).';
    }
    if (form.studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the prospective student’s name.';
    }
    if (!form.demoAcknowledged) {
      nextErrors.demoAcknowledged =
        'Please acknowledge that this is an interactive concept demonstration form.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedData(form);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedData(null);
  };

  const checkedCount = Object.values(checkedDocs).filter(Boolean).length;

  return (
    <div>
      <PageBanner
        kicker="Admissions"
        title="Thoughtful Guidance for Every Prospective Family"
        subtitle="Discover our four-stage admissions pathway, document preparation checklist, frequently asked questions, and interactive demonstration enquiry form."
        currentPage="Admissions"
      />

      {/* Introduction & Apply Now CTA */}
      <section className="py-14 lg:py-20 bg-[#FAF7F1] border-b border-[#E3DCCF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#542438]">
              Admissions Introduction
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#25242A]">
              A Welcoming Partnership Between Home and Academy
            </h2>
            <p className="text-base leading-relaxed text-[#57545E]">
              Choosing an international school is one of the most meaningful decisions a family
              makes. Our admissions process is designed to be clear, personal, and unhurried—helping
              both parents and students experience daily life at Northstar before enrolment.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={scrollToEnquiry}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#542438] hover:bg-[#3F1929] rounded-md transition-colors whitespace-nowrap"
            >
              <span>Apply Now</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Step-by-Step Pathway"
            title="The Admission Process"
            subtitle="From your first conversation with an advisor to student orientation."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADMISSION_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-7 rounded-lg bg-[#FAF7F1] border border-[#E3DCCF] flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif text-3xl font-semibold text-[#C5A46D] tabular-nums">
                    {item.step}.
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

      {/* Required Documents */}
      <section className="py-16 lg:py-24 bg-[#F1ECE1] border-y border-[#E3DCCF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <SectionHeader
                kicker="Preparation Checklist"
                title="Required Documents"
                subtitle="Use this interactive checklist to preview the standard records requested during a private school placement."
              />
              <div className="p-5 rounded-lg bg-[#FAF7F1] border border-[#E3DCCF]">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#25242A] inline-flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#542438]" aria-hidden="true" />
                    Checklist Progress
                  </span>
                  <span className="font-semibold text-[#542438] tabular-nums">
                    {checkedCount} / {REQUIRED_DOCUMENTS.length} ready
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {REQUIRED_DOCUMENTS.map((doc) => {
                const isChecked = !!checkedDocs[doc.id];
                return (
                  <label
                    key={doc.id}
                    className={`flex items-start gap-4 p-5 rounded-lg border cursor-pointer transition-colors ${
                      isChecked
                        ? 'bg-white border-[#542438]'
                        : 'bg-[#FAF7F1] border-[#E3DCCF] hover:bg-white'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleDoc(doc.id)}
                      className="mt-1 h-4 w-4 rounded border-[#542438] text-[#542438] focus:ring-[#C5A46D]"
                    />
                    <div>
                      <span className="block font-medium text-[#25242A] text-sm sm:text-base">
                        {doc.title}
                      </span>
                      <span className="block mt-1 text-xs sm:text-sm text-[#57545E]">
                        {doc.note}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Common Questions"
            title="Frequently Asked Questions"
            subtitle="Answers to common admissions, class-size, and demonstration questions."
          />

          <div className="mt-10 divide-y divide-[#E3DCCF] border-y border-[#E3DCCF]">
            {ADMISSIONS_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-2">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left group"
                  >
                    <span className="font-serif text-xl sm:text-2xl font-semibold text-[#25242A] group-hover:text-[#542438] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#542438] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-[#57545E]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Admission Enquiry Form */}
      <section id="enquiry" className="py-16 lg:py-24 bg-[#FAF7F1] border-t border-[#E3DCCF] scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Interactive Demonstration Form"
            title="Admission Enquiry Form"
            subtitle="Complete the validated enquiry form below to preview the admissions submission flow. No personal records are transmitted or stored."
          />

          <div className="mt-10 p-6 sm:p-10 rounded-lg bg-white border border-[#E3DCCF]">
            {submittedData ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div className="flex items-start gap-3 p-5 rounded-md bg-[#FAF7F1] border border-[#C5A46D]">
                  <CheckCircle2 className="w-6 h-6 text-[#542438] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#542438]">
                      Demonstration Response · Not Sent to a Live School
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#25242A]">
                      Admission Enquiry Preview Validated
                    </h3>
                    <p className="text-sm leading-relaxed text-[#57545E]">
                      Thank you, <strong>{submittedData.parentName}</strong>. Your sample enquiry for{' '}
                      <strong>{submittedData.studentName}</strong> ({submittedData.programme},{' '}
                      {submittedData.entryTerm}) passed client-side validation. Because Northstar
                      International Academy is a concept demonstration built by Quoll Digital
                      Solutions, <strong>no application has been sent to a real school or stored in a real database</strong>.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm border-t border-[#E3DCCF]">
                  <div>
                    <dt className="text-xs text-[#9B7B45] uppercase tracking-wider font-semibold">
                      Contact Email
                    </dt>
                    <dd className="mt-1 text-[#25242A]">{submittedData.email}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#9B7B45] uppercase tracking-wider font-semibold">
                      Telephone
                    </dt>
                    <dd className="mt-1 text-[#25242A] tabular-nums">{submittedData.phone}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#542438] border border-[#542438]/35 hover:bg-[#FAF7F1] rounded-md transition-colors"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Reset Demonstration Form</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="adm-parent-name"
                      className="block text-sm font-medium text-[#25242A] mb-1.5"
                    >
                      Parent / Guardian Full Name *
                    </label>
                    <input
                      id="adm-parent-name"
                      type="text"
                      value={form.parentName}
                      onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                      placeholder="e.g. Mrs. Claire Bennett"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#E3DCCF] bg-[#FAF7F1] text-[#25242A] focus:bg-white focus:border-[#542438] focus:outline-none"
                    />
                    {errors.parentName && (
                      <p className="mt-1.5 text-xs text-[#8C1D2F] flex items-center gap-1" role="alert">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.parentName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="adm-email"
                      className="block text-sm font-medium text-[#25242A] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="adm-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#E3DCCF] bg-[#FAF7F1] text-[#25242A] focus:bg-white focus:border-[#542438] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#8C1D2F] flex items-center gap-1" role="alert">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="adm-phone"
                      className="block text-sm font-medium text-[#25242A] mb-1.5"
                    >
                      Telephone Number *
                    </label>
                    <input
                      id="adm-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+00 000 000 0000"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#E3DCCF] bg-[#FAF7F1] text-[#25242A] focus:bg-white focus:border-[#542438] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#8C1D2F] flex items-center gap-1" role="alert">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="adm-student-name"
                      className="block text-sm font-medium text-[#25242A] mb-1.5"
                    >
                      Prospective Student Name *
                    </label>
                    <input
                      id="adm-student-name"
                      type="text"
                      value={form.studentName}
                      onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                      placeholder="Student first & last name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#E3DCCF] bg-[#FAF7F1] text-[#25242A] focus:bg-white focus:border-[#542438] focus:outline-none"
                    />
                    {errors.studentName && (
                      <p className="mt-1.5 text-xs text-[#8C1D2F] flex items-center gap-1" role="alert">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.studentName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="adm-programme"
                      className="block text-sm font-medium text-[#25242A] mb-1.5"
                    >
                      Programme Division
                    </label>
                    <select
                      id="adm-programme"
                      value={form.programme}
                      onChange={(e) => setForm({ ...form, programme: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#E3DCCF] bg-[#FAF7F1] text-[#25242A] focus:bg-white focus:border-[#542438] focus:outline-none"
                    >
                      <option>Early Years (Ages 3–5)</option>
                      <option>Primary Education (Ages 6–11)</option>
                      <option>Secondary Education (Ages 12–18)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="adm-term"
                      className="block text-sm font-medium text-[#25242A] mb-1.5"
                    >
                      Preferred Entry Term
                    </label>
                    <select
                      id="adm-term"
                      value={form.entryTerm}
                      onChange={(e) => setForm({ ...form, entryTerm: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#E3DCCF] bg-[#FAF7F1] text-[#25242A] focus:bg-white focus:border-[#542438] focus:outline-none"
                    >
                      <option>September 2027</option>
                      <option>January 2028</option>
                      <option>September 2028</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="adm-notes"
                    className="block text-sm font-medium text-[#25242A] mb-1.5"
                  >
                    Questions or Student Interests (Optional)
                  </label>
                  <textarea
                    id="adm-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Share questions about curriculum pathways, campus tours, or extracurricular clubs."
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#E3DCCF] bg-[#FAF7F1] text-[#25242A] focus:bg-white focus:border-[#542438] focus:outline-none"
                  />
                </div>

                <div className="p-4 rounded-md bg-[#FAF7F1] border border-[#E3DCCF]">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.demoAcknowledged}
                      onChange={(e) => setForm({ ...form, demoAcknowledged: e.target.checked })}
                      className="mt-1 h-4 w-4 rounded border-[#542438] text-[#542438] focus:ring-[#C5A46D]"
                    />
                    <span className="text-xs sm:text-sm text-[#57545E] leading-relaxed">
                      I understand this is a concept website demonstration by Quoll Digital Solutions
                      and submitting this form will display a sample confirmation locally without
                      sending data to a real school. *
                    </span>
                  </label>
                  {errors.demoAcknowledged && (
                    <p className="mt-2 text-xs text-[#8C1D2F] flex items-center gap-1" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.demoAcknowledged}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-white bg-[#542438] hover:bg-[#3F1929] rounded-md transition-colors"
                >
                  Submit Demonstration Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
