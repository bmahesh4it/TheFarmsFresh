import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { DEFAULT_SITE_CONTENT } from '../data/defaultSiteContent';
import { db, isFirebaseConfigured } from '../lib/firebase';
import type { SiteContent } from '../types/cms';

const STORAGE_KEY_CONTENT = 'farmsfresh_cms_content_v1';

interface SiteContentContextValue {
  content: SiteContent;
  isSyncing: boolean;
  storageMode: 'firebase' | 'local';
  saveContent: (next: SiteContent) => Promise<void>;
  resetToDefault: () => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

function normalizeContent(raw: Partial<SiteContent> | null): SiteContent {
  if (!raw) return DEFAULT_SITE_CONTENT;
  return {
    ...DEFAULT_SITE_CONTENT,
    ...raw,
    layout: {
      ...DEFAULT_SITE_CONTENT.layout,
      ...(raw.layout ?? {}),
    },
    hero: {
      ...DEFAULT_SITE_CONTENT.hero,
      ...(raw.hero ?? {}),
    },
  };
}

function loadLocalContent(): SiteContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CONTENT);
    return raw ? normalizeContent(JSON.parse(raw) as Partial<SiteContent>) : DEFAULT_SITE_CONTENT;
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(loadLocalContent);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;
    let cancelled = false;

    async function fetchPublished() {
      if (!db) return;
      setIsSyncing(true);
      try {
        const snap = await getDoc(doc(db, 'site_content', 'published'));
        if (!cancelled && snap.exists()) {
          setContent(normalizeContent(snap.data() as Partial<SiteContent>));
        }
      } catch {
        // Keep local fallback
      } finally {
        if (!cancelled) setIsSyncing(false);
      }
    }

    void fetchPublished();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CONTENT, JSON.stringify(content));
  }, [content]);

  async function saveContent(next: SiteContent): Promise<void> {
    const stamped: SiteContent = {
      ...next,
      updatedAt: new Date().toISOString(),
    };
    setContent(stamped);

    if (isFirebaseConfigured && db) {
      setIsSyncing(true);
      try {
        await setDoc(doc(db, 'site_content', 'published'), stamped);
      } catch {
        // Local storage already persisted
      } finally {
        setIsSyncing(false);
      }
    }
  }

  async function resetToDefault(): Promise<void> {
    await saveContent(structuredClone(DEFAULT_SITE_CONTENT));
  }

  return (
    <SiteContentContext.Provider
      value={{
        content,
        isSyncing,
        storageMode: isFirebaseConfigured ? 'firebase' : 'local',
        saveContent,
        resetToDefault,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent(): SiteContentContextValue {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used within SiteContentProvider');
  }
  return ctx;
}
