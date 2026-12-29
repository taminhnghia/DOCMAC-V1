import { ABOUT_IMAGE, STUDIO_CONTACT } from '../data/seedData';
import { UI_COPY } from '../data/translations';
import { ClientBrand, Language } from '../types';
import { ArtPlate } from './ArtPlate';
import { LogoMarquee } from './LogoMarquee';
import { ParallaxFrame, Reveal } from './motion/MotionPrimitives';

interface AboutViewProps {
  lang: Language;
  clients: ClientBrand[];
}

export function AboutView({ lang, clients }: AboutViewProps) {
  const copy = UI_COPY[lang].about;

  return (
    <div className="pt-32 md:pt-40">
      <section className="mx-auto max-w-[1440px] px-6 pb-20 md:px-10 md:pb-28 lg:px-14">
        <Reveal>
          <p className="mb-4 text-[12px] tracking-[0.14em] text-[#5C5953]">
            {copy.kicker}
          </p>
          <h1 className="font-display text-[clamp(2.6rem,5.8vw,5.25rem)] font-normal leading-[1.0] tracking-[-0.02em] text-[#141413] text-balance max-w-4xl">
            {copy.heading}
          </h1>
          <p className="mt-7 max-w-2xl text-[17px] leading-[1.7] text-[#5C5953]">
            {copy.lead}
          </p>
        </Reveal>

        <div className="mt-14 md:mt-20">
          <ParallaxFrame speed={24} className="aspect-[16/9] md:aspect-[21/10] w-full bg-[#E8E4DC]">
            <ArtPlate
              imageUrl={ABOUT_IMAGE}
              alt="DOCMAC Design Studio Manifesto"
              title="DOCMAC"
              priority
              zoomOnHover={false}
            />
          </ParallaxFrame>
        </div>

        {/* Story Split */}
        <div className="mt-20 md:mt-28 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-3xl md:text-4xl font-normal leading-[1.1] text-[#141413] text-balance">
              {copy.storyTitle}
            </h2>
            <p className="mt-5 font-mono text-[12px] tracking-[0.06em] text-[#78746C] tabular-nums">
              {lang === 'vi' ? STUDIO_CONTACT.addressVi : STUDIO_CONTACT.addressEn}
            </p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-7 space-y-6 text-[16px] leading-[1.78] text-[#5C5953]">
            <p>{copy.storyP1}</p>
            <p>{copy.storyP2}</p>
          </Reveal>
        </div>

        {/* 4 Numbered Services */}
        <div className="mt-24 md:mt-32 border-t border-[#141413]/12 pt-16">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl font-normal text-[#141413] mb-12">
              {copy.servicesTitle}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
            {copy.services.map((svc, idx) => (
              <Reveal key={svc.index} delay={idx * 70} className="border-t border-[#141413]/12 pt-6">
                <span className="font-mono text-[12px] text-[#8F3424] tabular-nums">
                  {svc.index}.
                </span>
                <h3 className="mt-3 font-display text-2xl md:text-3xl font-medium text-[#141413]">
                  {svc.title}
                </h3>
                <p className="mt-3 max-w-md text-[15px] leading-[1.68] text-[#5C5953]">
                  {svc.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <LogoMarquee clients={clients} lang={lang} />
    </div>
  );
}
