import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/seedData';
import { UI_COPY } from '../data/translations';
import { Inquiry, Language } from '../types';
import { MagneticButton, Reveal } from './motion/MotionPrimitives';

interface ContactViewProps {
  lang: Language;
  onSubmitInquiry: (inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => void;
}

export function ContactView({ lang, onSubmitInquiry }: ContactViewProps) {
  const copy = UI_COPY[lang].contact;
  const f = copy.form;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState<string>(f.services[0]);
  const [budget, setBudget] = useState<string>(f.budgets[1]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onSubmitInquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),
      service,
      budget,
      message: message.trim(),
    });
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setMessage('');
  };

  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="mb-4 text-[12px] tracking-[0.14em] text-[#5C5953]">
            {copy.ctaKicker}
          </p>
          <h1 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#141413]">
            {copy.pageTitle}
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.68] text-[#5C5953]">
            {copy.pageLead}
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-16 border-t border-[#141413]/12 pt-14 lg:grid-cols-12">
          {/* Contact Details Column */}
          <Reveal className="lg:col-span-5 space-y-10">
            <div>
              <p className="text-[12px] tracking-[0.1em] text-[#78746C] mb-2">
                {copy.studioAddress}
              </p>
              <p className="text-[17px] leading-[1.6] text-[#141413]">
                {lang === 'vi' ? STUDIO_CONTACT.addressVi : STUDIO_CONTACT.addressEn}
              </p>
            </div>
            <div>
              <p className="text-[12px] tracking-[0.1em] text-[#78746C] mb-2">
                {copy.directLine}
              </p>
              <p className="font-mono text-[16px] text-[#141413] tabular-nums space-x-3">
                <a href="tel:0908942208" className="editorial-link">
                  {STUDIO_CONTACT.phones[0]}
                </a>
                <span className="opacity-35">·</span>
                <a href="tel:0966667515" className="editorial-link">
                  {STUDIO_CONTACT.phones[1]}
                </a>
              </p>
            </div>
            <div>
              <p className="text-[12px] tracking-[0.1em] text-[#78746C] mb-2">
                {copy.emailLabel}
              </p>
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="editorial-link text-[17px] text-[#141413]"
              >
                {STUDIO_CONTACT.email}
              </a>
            </div>
            <div>
              <p className="text-[12px] tracking-[0.1em] text-[#78746C] mb-2">
                {copy.hoursLabel}
              </p>
              <p className="text-[15px] text-[#5C5953]">{copy.hoursValue}</p>
            </div>
          </Reveal>

          {/* Inquiry Form Column */}
          <Reveal delay={100} className="lg:col-span-7">
            {submitted ? (
              <div className="border border-[#141413]/15 bg-[#EFECE6]/60 p-10 md:p-14 space-y-5">
                <CheckCircle2 size={28} strokeWidth={1.6} className="text-[#8F3424]" />
                <h2 className="font-display text-3xl md:text-4xl font-medium text-[#141413]">
                  {f.successTitle}
                </h2>
                <p className="max-w-md text-[15px] leading-[1.7] text-[#5C5953]">
                  {f.successBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="editorial-link pt-2 text-[13px] font-medium text-[#141413]"
                >
                  {f.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[12px] text-[#5C5953] mb-2"
                    >
                      {f.name} *
                    </label>
                    <input
                      id="contact-name"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border-b border-[#141413]/25 bg-transparent py-3 text-[15px] text-[#141413] placeholder:text-[#9A958C] focus:border-[#141413] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[12px] text-[#5C5953] mb-2"
                    >
                      {f.email} *
                    </label>
                    <input
                      id="contact-email"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border-b border-[#141413]/25 bg-transparent py-3 text-[15px] text-[#141413] focus:border-[#141413] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[12px] text-[#5C5953] mb-2"
                    >
                      {f.phone}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border-b border-[#141413]/25 bg-transparent py-3 text-[15px] text-[#141413] focus:border-[#141413] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-[12px] text-[#5C5953] mb-2"
                    >
                      {f.company}
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full border-b border-[#141413]/25 bg-transparent py-3 text-[15px] text-[#141413] focus:border-[#141413] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-[12px] text-[#5C5953] mb-2"
                    >
                      {f.service}
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full border-b border-[#141413]/25 bg-[#F7F6F3] py-3 text-[15px] text-[#141413] focus:border-[#141413] focus:outline-none"
                    >
                      {f.services.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-[12px] text-[#5C5953] mb-2"
                    >
                      {f.budget}
                    </label>
                    <select
                      id="contact-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full border-b border-[#141413]/25 bg-[#F7F6F3] py-3 text-[15px] text-[#141413] focus:border-[#141413] focus:outline-none"
                    >
                      {f.budgets.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[12px] text-[#5C5953] mb-2"
                  >
                    {f.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full border-b border-[#141413]/25 bg-transparent py-3 text-[15px] text-[#141413] focus:border-[#141413] focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-2">
                  <MagneticButton
                    type="submit"
                    className="bg-[#141413] px-9 py-4 text-[13px] font-medium tracking-[0.04em] text-[#F7F6F3] hover:bg-[#8F3424] transition-colors"
                  >
                    {f.submit}
                  </MagneticButton>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </div>
  );
}
