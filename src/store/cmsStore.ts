import { SEED_DATA } from '../data/seedData';
import { Language, StudioData } from '../types';

const DATA_KEY = 'docmac_studio_data_v1';
const LANG_KEY = 'docmac_lang_pref_v1';

/**
 * Local-first CMS repository boundary.
 * Ready to swap transparently to Firestore / Supabase / Express REST API
 * during the One-Time Setup -> Go Live phase without touching UI components.
 */
export function loadStudioData(): StudioData {
  try {
    const raw = window.localStorage.getItem(DATA_KEY);
    if (!raw) return SEED_DATA;
    const parsed = JSON.parse(raw) as Partial<StudioData>;
    if (
      parsed &&
      Array.isArray(parsed.projects) &&
      Array.isArray(parsed.articles) &&
      Array.isArray(parsed.clients)
    ) {
      return {
        version: SEED_DATA.version,
        projects: parsed.projects,
        articles: parsed.articles,
        clients: parsed.clients,
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      };
    }
    return SEED_DATA;
  } catch {
    return SEED_DATA;
  }
}

export function saveStudioData(data: StudioData): void {
  try {
    window.localStorage.setItem(DATA_KEY, JSON.stringify(data));
  } catch {
    // Graceful no-op if storage quota is full
  }
}

export function resetStudioData(): StudioData {
  try {
    window.localStorage.removeItem(DATA_KEY);
  } catch {
    // Ignore storage errors
  }
  return SEED_DATA;
}

export function loadLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'vi';
  } catch {
    return 'vi';
  }
}

export function saveLanguage(lang: Language): void {
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}
