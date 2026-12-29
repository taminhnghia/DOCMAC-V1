import { ArrowLeft } from 'lucide-react';
import { UI_COPY } from '../data/translations';
import { Article, Language, RouteView } from '../types';
import { ArtPlate } from './ArtPlate';
import { ImageMaskReveal, Reveal } from './motion/MotionPrimitives';

interface JournalListViewProps {
  articles: Article[];
  lang: Language;
  onNavigate: (next: RouteView) => void;
}

export function JournalListView({ articles, lang, onNavigate }: JournalListViewProps) {
  const copy = UI_COPY[lang];
  const published = articles.filter((a) => a.published);

  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="mb-4 text-[12px] tracking-[0.14em] text-[#5C5953]">
            {copy.journal.kicker}
          </p>
          <h1 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#141413]">
            {copy.journal.heading}
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.68] text-[#5C5953]">
            {copy.journal.archiveLead}
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2">
          {published.map((article, idx) => (
            <Reveal key={article.id} delay={(idx % 2) * 90}>
              <article className="group border-t border-[#141413]/15 pt-7">
                <button
                  type="button"
                  data-cursor={copy.cursor.read}
                  onClick={() => onNavigate({ page: 'article', slug: article.slug })}
                  className="block w-full text-left"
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

                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#5C5953]">
                    <span>{article.category[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.displayDate[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime[lang]}</span>
                  </div>

                  <h2 className="mt-3 font-display text-3xl leading-[1.12] font-medium text-[#141413] group-hover:text-[#8F3424] transition-colors text-balance">
                    {article.title[lang]}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.68] text-[#5C5953]">
                    {article.excerpt[lang]}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#141413] group-hover:text-[#8F3424]">
                    {copy.journal.readMore} →
                  </span>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

interface ArticleDetailViewProps {
  article: Article;
  lang: Language;
  onNavigate: (next: RouteView) => void;
}

export function ArticleDetailView({ article, lang, onNavigate }: ArticleDetailViewProps) {
  const copy = UI_COPY[lang].journal;

  return (
    <article className="pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="mx-auto max-w-[1100px] px-6 md:px-10">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'journal' })}
          className="editorial-link mb-12 text-[13px] font-medium text-[#5C5953] hover:text-[#141413]"
        >
          <ArrowLeft size={14} strokeWidth={1.7} />
          <span>{copy.backToJournal}</span>
        </button>

        <Reveal>
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#5C5953] mb-5">
            <span>{article.category[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{article.displayDate[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime[lang]}</span>
          </div>
          <h1 className="font-display text-[clamp(2.3rem,5vw,4.2rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#141413] text-balance">
            {article.title[lang]}
          </h1>
          <p className="mt-6 text-[18px] leading-[1.65] text-[#5C5953]">
            {article.excerpt[lang]}
          </p>
        </Reveal>

        <div className="mt-12 aspect-[16/9] w-full overflow-hidden bg-[#EAE6DF]">
          <ArtPlate
            imageUrl={article.imageUrl}
            alt={article.title[lang]}
            title={article.category[lang]}
            year={article.date.slice(0, 4)}
            variant={article.plateVariant || 'minimal-horizon'}
            priority
            zoomOnHover={false}
          />
        </div>

        <div className="mx-auto mt-14 max-w-[68ch] space-y-6 text-[17px] leading-[1.82] text-[#2A2825]">
          {article.content[lang].map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
