import { UI_COPY } from '../data/translations';
import { Language, Project } from '../types';
import { ArtPlate } from './ArtPlate';
import { ImageMaskReveal, TiltFrame } from './motion/MotionPrimitives';

interface ProjectCardProps {
  project: Project;
  lang: Language;
  onSelect: (slug: string) => void;
  delay?: number;
  offsetClass?: string;
}

export function ProjectCard({
  project,
  lang,
  onSelect,
  delay = 0,
  offsetClass = '',
}: ProjectCardProps) {
  const copy = UI_COPY[lang];
  const categoryLabel = copy.portfolio.categories[project.category];

  return (
    <article className={`group ${offsetClass}`}>
      <button
        type="button"
        onClick={() => onSelect(project.slug)}
        data-cursor={copy.cursor.view}
        className="block w-full text-left focus-visible:outline-offset-8"
      >
        <TiltFrame maxTilt={2.8}>
          <ImageMaskReveal
            delay={delay}
            className="aspect-[4/3] w-full bg-[#EAE6DF]"
          >
            <ArtPlate
              imageUrl={project.imageUrl}
              alt={`${project.title[lang]} — ${project.client}`}
              title={project.title[lang]}
              subtitle={categoryLabel}
              year={project.year}
              variant={project.plateVariant}
              palette={project.platePalette}
            />
          </ImageMaskReveal>
        </TiltFrame>

        {/* Quiet unboxed editorial metadata — zero pill enclosures */}
        <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-[#141413]/12 pt-4">
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2 text-[12px] text-[#5C5953]">
              <span className="font-mono tabular-nums text-[#8F3424]">{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </div>
            <h3 className="font-display text-[clamp(1.65rem,2.4vw,2.35rem)] font-medium leading-[1.08] tracking-[-0.01em] text-[#141413] transition-colors duration-300 group-hover:text-[#8F3424]">
              {project.title[lang]}
            </h3>
            <p className="max-w-lg text-[14px] leading-[1.6] text-[#5C5953]">
              {project.summary[lang]}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="shrink-0 pt-6 font-sans text-[12px] tracking-[0.04em] text-[#5C5953] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#141413]"
          >
            →
          </span>
        </div>
      </button>
    </article>
  );
}
