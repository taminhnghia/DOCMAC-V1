import { ClientBrand, Language } from '../types';
import { UI_COPY } from '../data/translations';
import { Reveal } from './motion/MotionPrimitives';

interface LogoMarqueeProps {
  clients: ClientBrand[];
  lang: Language;
}

export function LogoMarquee({ clients, lang }: LogoMarqueeProps) {
  const copy = UI_COPY[lang].clients;
  const doubled = [...clients, ...clients];

  return (
    <section
      aria-label={copy.kicker}
      className="border-y border-[#141413]/10 bg-[#EFECE6]/55 py-16 md:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 mb-12">
        <Reveal>
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <p className="text-[12px] tracking-[0.12em] text-[#5C5953]">
              {copy.kicker}
            </p>
            <p className="max-w-md text-[15px] text-[#141413] md:text-right">
              {copy.heading}
            </p>
          </div>
        </Reveal>
      </div>

      {/* Infinite Continuous Marquee — pauses smoothly on hover */}
      <div className="dm-marquee-wrapper relative w-full overflow-hidden">
        {/* Soft horizontal edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 md:w-32 bg-gradient-to-r from-[#F3F1EC] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 md:w-32 bg-gradient-to-l from-[#F3F1EC] to-transparent"
        />

        <div className="dm-marquee-track flex items-center gap-12 md:gap-20 py-3">
          {doubled.map((client, idx) => (
            <div
              key={`${client.id}-${idx}`}
              className="group flex shrink-0 items-center gap-12 md:gap-20"
            >
              <div className="flex flex-col items-center justify-center opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                <span
                  className={`whitespace-nowrap text-[#141413] ${
                    client.style === 'serif'
                      ? 'font-display text-3xl md:text-4xl font-medium tracking-[0.04em]'
                      : client.style === 'italic'
                        ? 'font-display italic text-3xl md:text-4xl font-normal tracking-[0.01em]'
                        : client.style === 'caps'
                          ? 'font-sans text-lg md:text-xl font-semibold tracking-[0.22em]'
                          : 'font-sans text-xl md:text-2xl font-medium tracking-[-0.02em]'
                  }`}
                >
                  {client.name}
                </span>
                <span className="mt-1 text-[11px] tracking-[0.06em] text-[#78746C]">
                  {client.sector[lang]}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-[#141413]/25"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
