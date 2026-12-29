import { useCallback, useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { CmsView } from './components/CmsView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ArticleDetailView, JournalListView } from './components/JournalView';
import { CustomCursor } from './components/motion/CustomCursor';
import { PageCurtain, ScrollProgressLine } from './components/motion/MotionPrimitives';
import { ProjectDetailView } from './components/ProjectDetailView';
import { WorkArchiveView } from './components/WorkArchiveView';
import { usePrefersReducedMotion } from './hooks/useMotionPreferences';
import {
  loadLanguage,
  loadStudioData,
  resetStudioData,
  saveLanguage,
  saveStudioData,
} from './store/cmsStore';
import { Inquiry, Language, RouteView, StudioData } from './types';

function parseHashRoute(): RouteView {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash) return { page: 'home' };
  const parts = hash.split('/').filter(Boolean);
  if (parts[0] === 'work') return { page: 'work' };
  if (parts[0] === 'project' && parts[1]) return { page: 'project', slug: parts[1] };
  if (parts[0] === 'about') return { page: 'about' };
  if (parts[0] === 'journal') return { page: 'journal' };
  if (parts[0] === 'article' && parts[1]) return { page: 'article', slug: parts[1] };
  if (parts[0] === 'contact') return { page: 'contact' };
  if (parts[0] === 'cms') return { page: 'cms' };
  return { page: 'home' };
}

function toHash(route: RouteView): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'work':
      return '#/work';
    case 'project':
      return `#/project/${route.slug}`;
    case 'about':
      return '#/about';
    case 'journal':
      return '#/journal';
    case 'article':
      return `#/article/${route.slug}`;
    case 'contact':
      return '#/contact';
    case 'cms':
      return '#/cms';
  }
}

export default function App() {
  const reduced = usePrefersReducedMotion();
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [data, setData] = useState<StudioData>(() => loadStudioData());
  const [route, setRoute] = useState<RouteView>(() => parseHashRoute());
  const [curtainPhase, setCurtainPhase] = useState<'idle' | 'covering' | 'revealing'>('idle');

  // Keep studio data persisted locally
  const updateData = useCallback((next: StudioData) => {
    setData(next);
    saveStudioData(next);
  }, []);

  const handleResetData = useCallback(() => {
    const fresh = resetStudioData();
    setData(fresh);
  }, []);

  // Sync browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Dynamic HTML lang, document title, and meta description (SEO)
  useEffect(() => {
    document.documentElement.lang = lang;
    let title =
      lang === 'vi'
        ? 'DOCMAC Design — Thương Hiệu, Bao Bì & Nội Thất'
        : 'DOCMAC Design — Brand, Packaging & Interior Studio';

    if (route.page === 'work') {
      title =
        lang === 'vi' ? 'Lưu trữ dự án — DOCMAC Design' : 'Project Archive — DOCMAC Design';
    } else if (route.page === 'project') {
      const p = data.projects.find((item) => item.slug === route.slug);
      if (p) title = `${p.title[lang]} — DOCMAC Design`;
    } else if (route.page === 'about') {
      title = lang === 'vi' ? 'Về Độc Mác — DOCMAC Design' : 'About — DOCMAC Design';
    } else if (route.page === 'journal') {
      title = lang === 'vi' ? 'Tin tức & Ghi chép — DOCMAC Design' : 'Journal — DOCMAC Design';
    } else if (route.page === 'article') {
      const a = data.articles.find((item) => item.slug === route.slug);
      if (a) title = `${a.title[lang]} — DOCMAC Design`;
    } else if (route.page === 'contact') {
      title = lang === 'vi' ? 'Liên hệ — DOCMAC Design' : 'Contact — DOCMAC Design';
    } else if (route.page === 'cms') {
      title = 'Studio CMS — DOCMAC Design';
    }

    document.title = title;
  }, [lang, route, data.projects, data.articles]);

  // Toggle language VI <-> EN
  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === 'vi' ? 'en' : 'vi';
      saveLanguage(next);
      return next;
    });
  }, []);

  // Editorial Curtain Page Transition
  const navigate = useCallback(
    (next: RouteView) => {
      const targetHash = toHash(next);
      if (
        next.page === route.page &&
        ((next.page !== 'project' && next.page !== 'article') ||
          ('slug' in route && 'slug' in next && route.slug === next.slug))
      ) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (reduced) {
        window.location.hash = targetHash;
        setRoute(next);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      setCurtainPhase('covering');
      window.setTimeout(() => {
        window.history.pushState(null, '', targetHash);
        setRoute(next);
        window.scrollTo({ top: 0, behavior: 'auto' });
        setCurtainPhase('revealing');
        window.setTimeout(() => {
          setCurtainPhase('idle');
        }, 520);
      }, 400);
    },
    [route, reduced]
  );

  // Add new contact inquiry straight into CMS Inbox
  const handleSubmitInquiry = useCallback(
    (payload: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => {
      const entry: Inquiry = {
        ...payload,
        id: `inq-${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: 'new',
      };
      updateData({
        ...data,
        inquiries: [entry, ...data.inquiries],
      });
    },
    [data, updateData]
  );

  // Resolve active view content
  const renderMain = () => {
    switch (route.page) {
      case 'home':
        return (
          <HomeView
            lang={lang}
            projects={data.projects}
            articles={data.articles}
            clients={data.clients}
            onNavigate={navigate}
          />
        );
      case 'work':
        return (
          <WorkArchiveView
            lang={lang}
            projects={data.projects}
            onNavigate={navigate}
          />
        );
      case 'project': {
        const idx = data.projects.findIndex((p) => p.slug === route.slug);
        const project = idx >= 0 ? data.projects[idx] : data.projects[0];
        if (!project) {
          return (
            <WorkArchiveView
              lang={lang}
              projects={data.projects}
              onNavigate={navigate}
            />
          );
        }
        const nextProject =
          data.projects.length > 1
            ? data.projects[(idx + 1) % data.projects.length]
            : undefined;
        return (
          <ProjectDetailView
            project={project}
            nextProject={nextProject}
            lang={lang}
            onNavigate={navigate}
          />
        );
      }
      case 'about':
        return <AboutView lang={lang} clients={data.clients} />;
      case 'journal':
        return (
          <JournalListView
            articles={data.articles}
            lang={lang}
            onNavigate={navigate}
          />
        );
      case 'article': {
        const article =
          data.articles.find((a) => a.slug === route.slug) || data.articles[0];
        if (!article) {
          return (
            <JournalListView
              articles={data.articles}
              lang={lang}
              onNavigate={navigate}
            />
          );
        }
        return (
          <ArticleDetailView
            article={article}
            lang={lang}
            onNavigate={navigate}
          />
        );
      }
      case 'contact':
        return (
          <ContactView lang={lang} onSubmitInquiry={handleSubmitInquiry} />
        );
      case 'cms':
        return (
          <CmsView
            lang={lang}
            data={data}
            onUpdate={updateData}
            onReset={handleResetData}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6F3] text-[#141413] paper-grain flex flex-col">
      <ScrollProgressLine />
      <CustomCursor />
      <PageCurtain phase={curtainPhase} />

      <Header
        lang={lang}
        route={route}
        onToggleLang={toggleLang}
        onNavigate={navigate}
      />

      <main className="flex-1">{renderMain()}</main>

      <Footer
        lang={lang}
        showCtaBand={route.page !== 'contact' && route.page !== 'cms'}
        onNavigate={navigate}
      />
    </div>
  );
}
