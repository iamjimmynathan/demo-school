import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone, RotateCcw } from 'lucide-react';
import { CONTACT_PLACEHOLDERS } from '../data/schoolData';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';
import { CampusMapPlaceholder } from '../components/CampusMapPlaceholder';

interface ContactFormState {
  fullName: string;
  email: string;
  department: string;
  message: string;
}

const INITIAL_CONTACT: ContactFormState = {
  fullName: '',
  email: '',
  department: 'Admissions Office',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitted, setSubmitted] = useState<ContactFormState | null>(null);

  const validate = (): boolean => {
    const next: Partial<Record<keyof ContactFormState, string>> = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please enter a brief message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(form);
  };

  const handleReset = () => {
    setForm(INITIAL_CONTACT);
    setErrors({});
    setSubmitted(null);
  };

  return (
    <div>
      <PageBanner
        kicker="Contact Us"
        title="Connect with Our School Office"
        subtitle="Clearly labelled editable contact placeholders, office hours, campus map layout, and a validated demonstration enquiry form."
        currentPage="Contact Us"
      />

      <section className="py-16 lg:py-24 bg-[#FAF7F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Placeholders & Hours */}
            <div className="lg:col-span-5 space-y-8">
              <SectionHeader
                kicker="Editable Placeholders"
                title="School Contact Details"
                subtitle="Replace these clearly marked placeholders with the client institution’s verified contact channels during deployment."
              />

              <div className="p-6 sm:p-7 rounded-lg bg-white border border-[#E3DCCF] space-y-6">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#542438] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#9B7B45]">
                      {CONTACT_PLACEHOLDERS.emailLabel}
                    </span>
                    <p className="mt-1 text-sm text-[#25242A] font-medium">
                      {CONTACT_PLACEHOLDERS.emailValue}
                    </p>
                    <p className="text-xs text-[#57545E] mt-0.5">
                      General Office: {CONTACT_PLACEHOLDERS.generalEmailValue}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E3DCCF] flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#542438] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#9B7B45]">
                      {CONTACT_PLACEHOLDERS.phoneLabel}
                    </span>
                    <p className="mt-1 text-sm text-[#25242A] font-medium tabular-nums">
                      Main Reception: {CONTACT_PLACEHOLDERS.phoneValue}
                    </p>
                    <p className="text-xs text-[#57545E] mt-0.5 tabular-nums">
                      Admissions Desk: {CONTACT_PLACEHOLDERS.admissionsPhoneValue}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E3DCCF] flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#542438] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#9B7B45]">
                      {CONTACT_PLACEHOLDERS.addressLabel}
                    </span>
                    <div className="mt-1 text-sm text-[#57545E] space-y-0.5">
                      {CONTACT_PLACEHOLDERS.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E3DCCF] flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#542438] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="w-full">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#9B7B45] mb-2">
                      Office Hours (Sample Schedule)
                    </span>
                    <dl className="space-y-1.5 text-sm">
                      {CONTACT_PLACEHOLDERS.officeHours.map((row) => (
                        <div key={row.days} className="flex justify-between gap-4">
                          <dt className="text-[#57545E]">{row.days}</dt>
                          <dd className="text-[#25242A] font-medium tabular-nums">{row.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Enquiry Form */}
            <div className="lg:col-span-7 space-y-10">
              <div className="p-6 sm:p-10 rounded-lg bg-white border border-[#E3DCCF]">
                <h2 className="font-serif text-3xl font-semibold text-[#25242A]">
                  Send a Message
                </h2>
                <p className="mt-2 text-sm text-[#57545E]">
                  Validated demonstration contact form. Submissions stay locally in your browser.
                </p>

                {submitted ? (
                  <div className="mt-6 space-y-5" role="status" aria-live="polite">
                    <div className="flex items-start gap-3 p-5 rounded-md bg-[#FAF7F1] border border-[#C5A46D]">
                      <CheckCircle2 className="w-6 h-6 text-[#542438] shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#542438]">
                          Demonstration Confirmation
                        </p>
                        <h3 className="font-serif text-2xl font-semibold text-[#25242A]">
                          Message Validated Locally
                        </h3>
                        <p className="text-sm text-[#57545E] leading-relaxed">
                          Thank you, <strong>{submitted.fullName}</strong>. Your message intended
                          for <strong>{submitted.department}</strong> has been validated for this
                          concept showcase. No message has been transmitted to a live institution or
                          saved to an external database.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#542438] border border-[#542438]/35 hover:bg-[#FAF7F1] rounded-md transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Send Another Sample Message</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-[#25242A] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#E3DCCF] bg-[#FAF7F1] text-[#25242A] focus:bg-white focus:border-[#542438] focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-[#8C1D2F] flex items-center gap-1" role="alert">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-[#25242A] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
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
                    </div>

                    <div>
                      <label
                        htmlFor="contact-dept"
                        className="block text-sm font-medium text-[#25242A] mb-1.5"
                      >
                        Department / Topic
                      </label>
                      <select
                        id="contact-dept"
                        value={form.department}
                        onChange={(e) => setForm({ ...form, department: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#E3DCCF] bg-[#FAF7F1] text-[#25242A] focus:bg-white focus:border-[#542438] focus:outline-none"
                      >
                        <option>Admissions Office</option>
                        <option>General School Administration</option>
                        <option>Academics &amp; Curriculum</option>
                        <option>Campus Tours &amp; Events</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#25242A] mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="How may we assist you?"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#E3DCCF] bg-[#FAF7F1] text-[#25242A] focus:bg-white focus:border-[#542438] focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-[#8C1D2F] flex items-center gap-1" role="alert">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="px-7 py-3.5 text-sm font-semibold text-white bg-[#542438] hover:bg-[#3F1929] rounded-md transition-colors"
                    >
                      Send Demonstration Message
                    </button>
                  </form>
                )}
              </div>

              {/* Map / Location Placeholder */}
              <CampusMapPlaceholder />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
