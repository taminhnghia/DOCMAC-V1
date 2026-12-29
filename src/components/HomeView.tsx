import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/seedData';
import { UI_COPY } from '../data/translations';
import { Article, ClientBrand, Language, Project, ProjectCategory, RouteView } from '../types';
import { ArtPlate } from './ArtPlate';
import { LogoMarquee } from './LogoMarquee';
import { ProjectCard } from './ProjectCard';
import {
  ImageMaskReveal,
  MagneticButton,
  ParallaxFrame,
  Reveal,
} from './motion/MotionPrimitives';

interface HomeViewProps {
  lang: Language;
  projects: Project[];
  articles: Article[];
  clients: ClientBrand[];
  onNavigate: (next: RouteView) => void;
}

export function HomeView({
  lang,
  projects,
  articles,
  clients,
  onNavigate,
}: HomeViewProps) {
  const copy = UI_COPY[lang];
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');

  const featuredProjects =
    filter === 'all'
      ? projects.filter((p) => p.featured).slice(0, 6)
      : projects.filter((p) => p.category === filter).slice(0, 6);

  const latestArticles = articles.filter((a) => a.published).slice(0, 3);

  const filterKeys: ('all' | ProjectCategory)[] = [
    'all',
    'branding',
    'packaging',
    'interior',
    'illustration',
  ];

  const scrollToPortfolio = () => {
    const el = document.getElementById('selected-work');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* 1. ARTISTIC EDITORIAL HERO */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          {/* Top Kicker */}
          <div className="overflow-hidden mb-6">
            <p
              className="dm-reveal-line text-[12px] tracking-[0.14em] text-[#5C5953]"
              style={{ animationDelay: '60ms' }}
            >
              {copy.hero.kicker}
            </p>
          </div>

          {/* Oversized Kinetic Display Headline */}
          <h1 className="font-display text-[clamp(2.85rem,6.6vw,6.15rem)] font-normal leading-[0.98] tracking-[-0.025em] text-[#141413] text-balance max-w-[1220px]">
            <span className="block overflow-hidden pb-1">
              <span className="dm-reveal-line block" style={{ animationDelay: '140ms' }}>
                {copy.hero.line1}
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span
                className="dm-reveal-line block italic font-normal text-[#8F3424]"
                style={{ animationDelay: '240ms' }}
              >
                {copy.hero.line2}
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="dm-reveal-line block" style={{ animationDelay: '340ms' }}>
                {copy.hero.line3}
              </span>
            </span>
          </h1>

          {/* Lead Copy & Magnetic CTA Row */}
          <div className="mt-8 md:mt-12 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6 lg:col-span-5">
              <p
                className="dm-reveal-line text-[15px] md:text-[16px] leading-[1.68] text-[#5C5953]"
                style={{ animationDelay: '440ms' }}
              >
                {copy.hero.lead}
              </p>
            </div>
            <div
              className="dm-reveal-line md:col-span-6 lg:col-span-7 flex flex-wrap items-center gap-5 md:justify-end"
              style={{ animationDelay: '520ms' }}
            >
              <MagneticButton
                onClick={scrollToPortfolio}
                className="inline-flex items-center gap-2.5 bg-[#141413] px-7 py-4 text-[13px] font-medium tracking-[0.04em] text-[#F7F6F3] transition-colors hover:bg-[#8F3424] whitespace-nowrap"
              >
                <span>{copy.hero.ctaPrimary}</span>
                <ArrowDown size={15} strokeWidth={1.7} />
              </MagneticButton>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'about' })}
                className="editorial-link text-[13px] font-medium text-[#141413] whitespace-nowrap py-2"
              >
                {copy.hero.ctaSecondary}
                <ArrowUpRight size={14} strokeWidth={1.7} />
              </button>
            </div>
          </div>

          {/* Panoramic Studio Visual Plate with Mask Unveil & Subtle Parallax */}
          <div className="mt-12 md:mt-16 relative">
            <ParallaxFrame
              speed={28}
              className="dm-hero-media aspect-[16/9] md:aspect-[21/10] w-full bg-[#E8E4DC]"
            >
              <ArtPlate
                imageUrl={HERO_IMAGE}
                alt={
                  lang === 'vi'
                    ? 'Không gian xưởng sáng tạo DOCMAC Design theo phong cách Wabi-Sabi'
                    : 'DOCMAC Design Wabi-Sabi creative studio interior in Saigon'
                }
                title="DOCMAC Studio"
                priority
                zoomOnHover={false}
              />
            </ParallaxFrame>
          </div>

          {/* Full-width Studio Metrics Strip directly below hero */}
          <div className="mt-10 md:mt-14 grid grid-cols-2 gap-8 border-t border-[#141413]/12 pt-8 md:grid-cols-4">
            {copy.hero.metrics.map((m, idx) => (
              <Reveal key={m.label} delay={idx * 70}>
                <p className="font-display text-4xl md:text-5xl font-medium tracking-tight text-[#141413] tabular-nums">
                  {m.value}
                </p>
                <p className="mt-1.5 text-[13px] leading-[1.45] text-[#5C5953]">
                  {m.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. LARGE-FORMAT TWO-COLUMN PORTFOLIO */}
      <section
        id="selected-work"
        className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28 lg:px-14 scroll-mt-24"
      >
        <Reveal>
          <div className="flex flex-col gap-8 border-b border-[#141413]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-3 text-[12px] tracking-[0.14em] text-[#5C5953]">
                {copy.portfolio.kicker}
              </p>
              <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.75rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#141413]">
                {copy.portfolio.heading}
              </h2>
            </div>

            {/* Interactive Discipline Filter Controls */}
            <div
              role="tablist"
              aria-label={lang === 'vi' ? 'Lọc theo lĩnh vực' : 'Filter by discipline'}
              className="flex flex-wrap items-center gap-1 bg-[#EFECE6] p-1 self-start lg:self-auto"
            >
              {filterKeys.map((key) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(key)}
                    className={`whitespace-nowrap px-3.5 py-2 text-[12px] font-medium transition-colors ${
                      active
                        ? 'bg-[#141413] text-[#F7F6F3]'
                        : 'text-[#5C5953] hover:text-[#141413]'
                    }`}
                  >
                    {copy.portfolio.filters[key]}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {featuredProjects.length === 0 ? (
          <div className="py-20 text-center text-[15px] text-[#5C5953]">
            {copy.portfolio.emptyFilter}
          </div>
        ) : (
          <div className="mt-14 md:mt-20 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-16 lg:gap-y-24">
            {featuredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                lang={lang}
                delay={(idx % 2) * 110}
                offsetClass={idx % 2 === 1 ? 'md:mt-16' : ''}
                onSelect={(slug) => onNavigate({ page: 'project', slug })}
              />
            ))}
          </div>
        )}

        <Reveal className="mt-20 md:mt-28 flex justify-center border-t border-[#141413]/12 pt-12">
          <MagneticButton
            onClick={() => onNavigate({ page: 'work' })}
            className="inline-flex items-center gap-3 border border-[#141413]/25 bg-transparent px-8 py-4 text-[13px] font-medium tracking-[0.04em] text-[#141413] hover:border-[#141413] hover:bg-[#141413] hover:text-[#F7F6F3] transition-colors whitespace-nowrap"
          >
            <span>{copy.portfolio.viewAll}</span>
            <span className="font-mono text-[12px] tabular-nums opacity-70">
              ({projects.length})
            </span>
          </MagneticButton>
        </Reveal>
      </section>

      {/* 3. INFINITE CLIENT & PARTNER LOGO MARQUEE */}
      <LogoMarquee clients={clients} lang={lang} />

      {/* 4. LATEST JOURNAL / NEWS (EXACTLY 3 LATEST) */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-32 lg:px-14">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-14 md:mb-16">
            <div>
              <p className="mb-3 text-[12px] tracking-[0.14em] text-[#5C5953]">
                {copy.journal.kicker}
              </p>
              <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-normal leading-[1.05] tracking-[-0.02em] text-[#141413]">
                {copy.journal.heading}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'journal' })}
              className="editorial-link text-[13px] font-medium text-[#141413] self-start sm:self-auto whitespace-nowrap"
            >
              {copy.journal.viewAll}
              <ArrowUpRight size={14} strokeWidth={1.7} />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
          {latestArticles.map((article, idx) => (
            <Reveal key={article.id} delay={idx * 90}>
              <article className="group flex h-full flex-col border-t border-[#141413]/15 pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'article', slug: article.slug })}
                  data-cursor={copy.cursor.read}
                  className="flex h-full flex-col text-left"
                >
                  <ImageMaskReveal className="aspect-[16/10] w-full bg-[#EAE6DF] mb-6">
                    <ArtPlate
                      imageUrl={article.imageUrl}
                      alt={article.title[lang]}
                      title={article.category[lang]}
                      year={article.date.slice(0, 4)}
                      variant={article.plateVariant || 'minimal-horizon'}
                    />
                  </ImageMaskReveal>

                  {/* Unboxed editorial meta */}
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#5C5953]">
                    <span>{article.category[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.displayDate[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime[lang]}</span>
                  </div>

                  <h3 className="mt-3 font-display text-[1.6rem] leading-[1.18] font-medium text-[#141413] transition-colors group-hover:text-[#8F3424] text-balance">
                    {article.title[lang]}
                  </h3>

                  <p className="mt-3 text-[14px] leading-[1.65] text-[#5C5953] line-clamp-3">
                    {article.excerpt[lang]}
                  </p>

                  <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#141413] group-hover:text-[#8F3424] transition-colors">
                    {copy.journal.readMore}
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
