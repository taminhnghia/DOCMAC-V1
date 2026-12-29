import { ArrowUpRight } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/seedData';
import { UI_COPY } from '../data/translations';
import { Language, RouteView } from '../types';
import { BrandMark } from './BrandMark';
import { MagneticButton, Reveal } from './motion/MotionPrimitives';

interface FooterProps {
  lang: Language;
  showCtaBand?: boolean;
  onNavigate: (next: RouteView) => void;
}

export function Footer({ lang, showCtaBand = true, onNavigate }: FooterProps) {
  const copy = UI_COPY[lang];

  return (
    <footer className="bg-[#141413] text-[#F7F6F3]">
      {showCtaBand && (
        <section className="mx-auto max-w-[1440px] border-b border-[#F7F6F3]/12 px-6 py-24 md:px-10 md:py-32 lg:px-14">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="mb-5 text-[12px] tracking-[0.14em] text-[#C8C3B8]">
                  {copy.contact.ctaKicker}
                </p>
                <h2 className="font-display text-[clamp(2.6rem,6vw,5.25rem)] font-normal leading-[0.98] tracking-[-0.02em] text-balance text-[#F7F6F3]">
                  {copy.contact.ctaHeading}
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-7">
              <Reveal delay={120}>
                <p className="max-w-sm text-[15px] leading-[1.65] text-[#C8C3B8] lg:text-right">
                  {copy.contact.ctaBody}
                </p>
              </Reveal>
              <Reveal delay={200}>
                <MagneticButton
                  onClick={() => onNavigate({ page: 'contact' })}
                  dataCursor={lang === 'vi' ? 'Liên hệ' : 'Inquire'}
                  className="inline-flex items-center gap-2.5 bg-[#F7F6F3] px-7 py-4 text-[13px] font-medium tracking-[0.04em] text-[#141413] hover:bg-[#8F3424] hover:text-[#F7F6F3] transition-colors whitespace-nowrap"
                >
                  <span>{copy.contact.ctaButton}</span>
                  <ArrowUpRight size={15} strokeWidth={1.8} />
                </MagneticButton>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* Refined Minimal Footer Grid */}
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20 lg:px-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              aria-label="DOCMAC Design"
            >
              <BrandMark variant="dark" />
            </button>
            <p className="max-w-xs text-[14px] leading-[1.65] text-[#B8B3A8]">
              {copy.footer.tagline}
            </p>
            <p className="text-[12px] text-[#8A857C]">
              {lang === 'vi' ? STUDIO_CONTACT.companyVi : STUDIO_CONTACT.companyEn} · Est.{' '}
              <span className="font-mono tabular-nums">{STUDIO_CONTACT.founded}</span>
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-4">
            <p className="text-[12px] tracking-[0.1em] text-[#8A857C]">
              {copy.footer.navigate}
            </p>
            <ul className="space-y-2.5 text-[14px] text-[#E6E2DA]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'work' })}
                  className="editorial-link hover:text-white transition-colors"
                >
                  {copy.nav.work}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="editorial-link hover:text-white transition-colors"
                >
                  {copy.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'journal' })}
                  className="editorial-link hover:text-white transition-colors"
                >
                  {copy.nav.journal}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="editorial-link hover:text-white transition-colors"
                >
                  {copy.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Studio Contact */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-[12px] tracking-[0.1em] text-[#8A857C]">
              {copy.footer.studio}
            </p>
            <div className="space-y-2 text-[14px] leading-[1.6] text-[#E6E2DA]">
              <p>{lang === 'vi' ? STUDIO_CONTACT.addressVi : STUDIO_CONTACT.addressEn}</p>
              <p className="font-mono text-[13px] tabular-nums">
                <a href="tel:0908942208" className="hover:text-white transition-colors">
                  {STUDIO_CONTACT.phones[0]}
                </a>
                <span className="mx-2 text-[#F7F6F3]/30">·</span>
                <a href="tel:0966667515" className="hover:text-white transition-colors">
                  {STUDIO_CONTACT.phones[1]}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="editorial-link hover:text-white transition-colors"
                >
                  {STUDIO_CONTACT.email}
                </a>
              </p>
            </div>
          </div>

          {/* Connect & CMS */}
          <div className="md:col-span-2 space-y-4">
            <p className="text-[12px] tracking-[0.1em] text-[#8A857C]">
              {copy.footer.connect}
            </p>
            <ul className="space-y-2.5 text-[14px] text-[#E6E2DA]">
              {STUDIO_CONTACT.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link hover:text-white transition-colors"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'cms' })}
                  className="editorial-link text-[#C8C3B8] hover:text-white transition-colors text-[13px]"
                >
                  {copy.footer.cmsLink}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-16 flex flex-col gap-3 border-t border-[#F7F6F3]/10 pt-8 text-[12px] text-[#8A857C] sm:flex-row sm:items-center sm:justify-between">
          <p>{copy.footer.rights}</p>
          <a
            href={STUDIO_CONTACT.website}
            target="_blank"
            rel="noreferrer"
            className="editorial-link hover:text-[#E6E2DA] transition-colors self-start sm:self-auto"
          >
            docmac.design
          </a>
        </div>
      </div>
    </footer>
  );
}
