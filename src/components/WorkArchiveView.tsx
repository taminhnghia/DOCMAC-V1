import { useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import { UI_COPY } from '../data/translations';
import { Language, Project, ProjectCategory, RouteView } from '../types';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './motion/MotionPrimitives';

interface WorkArchiveViewProps {
  lang: Language;
  projects: Project[];
  onNavigate: (next: RouteView) => void;
}

export function WorkArchiveView({ lang, projects, onNavigate }: WorkArchiveViewProps) {
  const copy = UI_COPY[lang];
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [layoutMode, setLayoutMode] = useState<'grid' | 'index'>('grid');

  const filtered =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  const filterKeys: ('all' | ProjectCategory)[] = [
    'all',
    'branding',
    'packaging',
    'interior',
    'illustration',
  ];

  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="mb-4 text-[12px] tracking-[0.14em] text-[#5C5953]">
            {copy.portfolio.kicker}
          </p>
          <h1 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#141413]">
            {copy.portfolio.archiveTitle}
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.68] text-[#5C5953]">
            {copy.portfolio.archiveLead}
          </p>
        </Reveal>

        {/* Controls Bar: Filters + Grid/Index Toggle */}
        <div className="mt-14 flex flex-col gap-5 border-y border-[#141413]/12 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label={lang === 'vi' ? 'Lọc dự án' : 'Filter projects'}
            className="flex flex-wrap items-center gap-1 bg-[#EFECE6] p-1 self-start"
          >
            {filterKeys.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                onClick={() => setFilter(key)}
                className={`whitespace-nowrap px-3.5 py-2 text-[12px] font-medium transition-colors ${
                  filter === key
                    ? 'bg-[#141413] text-[#F7F6F3]'
                    : 'text-[#5C5953] hover:text-[#141413]'
                }`}
              >
                {copy.portfolio.filters[key]}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <span className="mr-2 font-mono text-[12px] text-[#78746C] tabular-nums">
              {filtered.length} {lang === 'vi' ? 'dự án' : 'works'}
            </span>
            <button
              type="button"
              onClick={() => setLayoutMode('grid')}
              aria-label={lang === 'vi' ? 'Xem dạng lưới' : 'Grid view'}
              className={`inline-flex h-9 w-9 items-center justify-center border transition-colors ${
                layoutMode === 'grid'
                  ? 'border-[#141413] bg-[#141413] text-[#F7F6F3]'
                  : 'border-[#141413]/15 text-[#5C5953] hover:text-[#141413]'
              }`}
            >
              <LayoutGrid size={15} strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('index')}
              aria-label={lang === 'vi' ? 'Xem dạng danh sách' : 'Index view'}
              className={`inline-flex h-9 w-9 items-center justify-center border transition-colors ${
                layoutMode === 'index'
                  ? 'border-[#141413] bg-[#141413] text-[#F7F6F3]'
                  : 'border-[#141413]/15 text-[#5C5953] hover:text-[#141413]'
              }`}
            >
              <List size={15} strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Grid View vs Index View */}
        {filtered.length === 0 ? (
          <p className="py-24 text-center text-[15px] text-[#5C5953]">
            {copy.portfolio.emptyFilter}
          </p>
        ) : layoutMode === 'grid' ? (
          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-16 lg:gap-y-24">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                lang={lang}
                delay={(idx % 2) * 80}
                onSelect={(slug) => onNavigate({ page: 'project', slug })}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 border-t border-[#141413]/12">
            {filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                data-cursor={copy.cursor.view}
                onClick={() => onNavigate({ page: 'project', slug: project.slug })}
                className="group flex w-full flex-col gap-2 border-b border-[#141413]/12 py-6 text-left transition-colors hover:bg-[#EFECE6]/60 md:flex-row md:items-center md:justify-between md:px-4"
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-mono text-[12px] text-[#8F3424] tabular-nums w-7 shrink-0">
                    {project.index}
                  </span>
                  <span className="font-display text-2xl md:text-3xl font-medium text-[#141413] group-hover:text-[#8F3424] transition-colors">
                    {project.title[lang]}
                  </span>
                </div>
                <div className="flex items-center gap-6 pl-13 md:pl-0 text-[13px] text-[#5C5953]">
                  <span>{copy.portfolio.categories[project.category]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.location[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
