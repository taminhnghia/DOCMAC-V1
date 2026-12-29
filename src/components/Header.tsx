import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { UI_COPY } from '../data/translations';
import { Language, RouteView } from '../types';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  lang: Language;
  route: RouteView;
  onToggleLang: () => void;
  onNavigate: (next: RouteView) => void;
}

export function Header({ lang, route, onToggleLang, onNavigate }: HeaderProps) {
  const copy = UI_COPY[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNav = (next: RouteView) => {
    setMenuOpen(false);
    onNavigate(next);
  };

  const navItems: { label: string; target: RouteView; active: boolean }[] = [
    {
      label: copy.work,
      target: { page: 'work' },
      active: route.page === 'work' || route.page === 'project',
    },
    {
      label: copy.about,
      target: { page: 'about' },
      active: route.page === 'about',
    },
    {
      label: copy.journal,
      target: { page: 'journal' },
      active: route.page === 'journal' || route.page === 'article',
    },
    {
      label: copy.contact,
      target: { page: 'contact' },
      active: route.page === 'contact',
    },
  ];

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || menuOpen
            ? 'bg-[#F7F6F3]/95 backdrop-blur-md border-b border-[#141413]/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-[1440px] items-center justify-between gap-8 px-6 md:px-10 lg:px-14">
          {/* Zone 1: Single-line Brand Wordmark & Official Seal */}
          <button
            type="button"
            onClick={() => handleNav({ page: 'home' })}
            className="whitespace-nowrap shrink-0 py-1 focus-visible:outline-offset-4"
            aria-label="DOCMAC Design — Home"
          >
            <BrandMark variant="light" />
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Primary Navigation'}
            className="hidden md:flex items-center gap-8 lg:gap-10"
          >
            {navItems.map((item) => (
              <button
                key={item.target.page}
                type="button"
                onClick={() => handleNav(item.target)}
                className={`editorial-link whitespace-nowrap shrink-0 text-[13px] font-medium tracking-[0.02em] transition-colors ${
                  item.active ? 'text-[#141413]' : 'text-[#5C5953] hover:text-[#141413]'
                }`}
              >
                {item.label}
                {item.active && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-[2px] left-0 right-0 h-[1px] bg-[#8F3424]"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Zone 3: Language switch + Single Primary Action / Mobile Toggle */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="whitespace-nowrap shrink-0 text-[12px] font-medium tracking-[0.08em] text-[#5C5953] hover:text-[#141413] transition-colors px-1.5 py-1.5 min-h-[40px] md:min-h-0"
              aria-label={lang === 'vi' ? 'Switch language to English' : 'Chuyển ngôn ngữ sang Tiếng Việt'}
            >
              <span className={lang === 'vi' ? 'text-[#141413] font-semibold' : ''}>VI</span>
              <span className="mx-1 opacity-40" aria-hidden="true">/</span>
              <span className={lang === 'en' ? 'text-[#141413] font-semibold' : ''}>EN</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav({ page: 'contact' })}
              className="hidden md:inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-[#141413] px-5 py-2.5 text-[12px] font-medium tracking-[0.04em] text-[#F7F6F3] transition-colors hover:bg-[#8F3424]"
            >
              {copy.cta}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center text-[#141413]"
              aria-label={menuOpen ? copy.close : copy.menu}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Editorial Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#F7F6F3] px-6 pb-10 pt-28 transition-[opacity,visibility] duration-300 md:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col border-t border-[#141413]/12">
          <button
            type="button"
            onClick={() => handleNav({ page: 'home' })}
            className="flex items-baseline justify-between border-b border-[#141413]/12 py-5 text-left"
          >
            <span className="font-display text-4xl font-medium text-[#141413]">
              {lang === 'vi' ? 'Trang chủ' : 'Home'}
            </span>
            <span className="font-mono text-xs text-[#78746C] tabular-nums">00</span>
          </button>
          {navItems.map((item, idx) => (
            <button
              key={item.target.page}
              type="button"
              onClick={() => handleNav(item.target)}
              className="flex items-baseline justify-between border-b border-[#141413]/12 py-5 text-left"
            >
              <span className="font-display text-4xl font-medium text-[#141413]">
                {item.label}
              </span>
              <span className="font-mono text-xs text-[#78746C] tabular-nums">
                0{idx + 1}
              </span>
            </button>
          ))}
        </nav>

        <div className="flex items-center justify-between pt-6 text-[13px] text-[#5C5953]">
          <button
            type="button"
            onClick={() => handleNav({ page: 'cms' })}
            className="editorial-link text-[#141413] font-medium"
          >
            {copy.cms}
          </button>
          <span>HCMC · Est. 2017</span>
        </div>
      </div>
    </>
  );
}
