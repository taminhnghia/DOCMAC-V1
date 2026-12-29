import { ArrowLeft, ArrowRight } from 'lucide-react';
import { UI_COPY } from '../data/translations';
import { Language, Project, RouteView } from '../types';
import { ArtPlate } from './ArtPlate';
import { ImageMaskReveal, ParallaxFrame, Reveal } from './motion/MotionPrimitives';

interface ProjectDetailViewProps {
  project: Project;
  nextProject?: Project;
  lang: Language;
  onNavigate: (next: RouteView) => void;
}

export function ProjectDetailView({
  project,
  nextProject,
  lang,
  onNavigate,
}: ProjectDetailViewProps) {
  const copy = UI_COPY[lang].portfolio;

  return (
    <article className="pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Back button */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'work' })}
          className="editorial-link mb-12 text-[13px] font-medium text-[#5C5953] hover:text-[#141413]"
        >
          <ArrowLeft size={14} strokeWidth={1.7} />
          <span>{copy.backToWork}</span>
        </button>

        {/* Title Header */}
        <Reveal>
          <div className="flex items-center gap-2 text-[12px] text-[#5C5953] mb-5">
            <span className="font-mono text-[#8F3424] tabular-nums">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{copy.categories[project.category]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>
          <h1 className="font-display text-[clamp(2.6rem,5.8vw,5.25rem)] font-normal leading-[1.0] tracking-[-0.02em] text-[#141413] text-balance max-w-4xl">
            {project.title[lang]}
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-[1.68] text-[#5C5953]">
            {project.summary[lang]}
          </p>
        </Reveal>

        {/* Metadata Bar */}
        <div className="mt-12 grid grid-cols-2 gap-8 border-y border-[#141413]/12 py-7 md:grid-cols-4">
          <div>
            <p className="text-[12px] text-[#78746C] mb-1.5">{copy.labels.client}</p>
            <p className="text-[15px] font-medium text-[#141413]">{project.client}</p>
          </div>
          <div>
            <p className="text-[12px] text-[#78746C] mb-1.5">{copy.labels.year}</p>
            <p className="font-mono text-[15px] text-[#141413] tabular-nums">{project.year}</p>
          </div>
          <div>
            <p className="text-[12px] text-[#78746C] mb-1.5">{copy.labels.location}</p>
            <p className="text-[15px] text-[#141413]">{project.location[lang]}</p>
          </div>
          <div>
            <p className="text-[12px] text-[#78746C] mb-1.5">{copy.labels.disciplines}</p>
            <p className="text-[14px] leading-[1.55] text-[#141413]">
              {project.disciplines.map((d) => d[lang]).join(' · ')}
            </p>
          </div>
        </div>

        {/* Monumental Hero Media */}
        <div className="mt-12 md:mt-16">
          <ParallaxFrame speed={24} className="aspect-[16/10] w-full bg-[#EAE6DF]">
            <ArtPlate
              imageUrl={project.imageUrl}
              alt={`${project.title[lang]} — ${project.client}`}
              title={project.title[lang]}
              subtitle={copy.categories[project.category]}
              year={project.year}
              variant={project.plateVariant}
              palette={project.platePalette}
              priority
              zoomOnHover={false}
            />
          </ParallaxFrame>
        </div>

        {/* Editorial Case Study Narrative */}
        <div className="mt-20 md:mt-28 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4 border-t border-[#141413]/12 pt-6">
            <h2 className="font-display text-2xl font-medium text-[#141413] mb-4">
              {copy.labels.challenge}
            </h2>
            <p className="text-[15px] leading-[1.72] text-[#5C5953]">
              {project.challenge[lang]}
            </p>
          </Reveal>
          <Reveal delay={90} className="lg:col-span-4 border-t border-[#141413]/12 pt-6">
            <h2 className="font-display text-2xl font-medium text-[#141413] mb-4">
              {copy.labels.approach}
            </h2>
            <p className="text-[15px] leading-[1.72] text-[#5C5953]">
              {project.approach[lang]}
            </p>
          </Reveal>
          <Reveal delay={180} className="lg:col-span-4 border-t border-[#141413]/12 pt-6">
            <h2 className="font-display text-2xl font-medium text-[#141413] mb-4">
              {copy.labels.outcome}
            </h2>
            <p className="text-[15px] leading-[1.72] text-[#5C5953]">
              {project.outcome[lang]}
            </p>
          </Reveal>
        </div>

        {/* Next Project Editorial Teaser */}
        {nextProject && (
          <Reveal className="mt-24 md:mt-32 border-t border-[#141413]/12 pt-14">
            <button
              type="button"
              data-cursor={UI_COPY[lang].cursor.view}
              onClick={() => onNavigate({ page: 'project', slug: nextProject.slug })}
              className="group grid w-full grid-cols-1 items-center gap-8 text-left md:grid-cols-12"
            >
              <div className="md:col-span-7 space-y-3">
                <p className="text-[12px] tracking-[0.14em] text-[#5C5953]">
                  {copy.nextProject}
                </p>
                <p className="font-display text-[clamp(2rem,4vw,3.6rem)] font-normal leading-[1.05] text-[#141413] group-hover:text-[#8F3424] transition-colors">
                  {nextProject.title[lang]}
                </p>
                <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#141413]">
                  <span>{nextProject.client}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{nextProject.year}</span>
                  <ArrowRight
                    size={14}
                    className="ml-1 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </div>
              <div className="md:col-span-5">
                <ImageMaskReveal className="aspect-[16/10] w-full bg-[#EAE6DF]">
                  <ArtPlate
                    imageUrl={nextProject.imageUrl}
                    alt={nextProject.title[lang]}
                    title={nextProject.title[lang]}
                    year={nextProject.year}
                    variant={nextProject.plateVariant}
                    palette={nextProject.platePalette}
                  />
                </ImageMaskReveal>
              </div>
            </button>
          </Reveal>
        )}
      </div>
    </article>
  );
}
