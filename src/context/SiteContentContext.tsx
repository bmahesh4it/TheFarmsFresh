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
import { generateWebsiteProposal } from '../lib/aiAgentEngine';
import type {
  AiProposal,
  DeploymentRecord,
  SiteContent,
  SiteVersionRecord,
} from '../types/cms';

const STORAGE_KEY_CONTENT = 'farmsfresh_published_content_v2';
const STORAGE_KEY_VERSIONS = 'farmsfresh_versions_v2';
const STORAGE_KEY_PROPOSALS = 'farmsfresh_proposals_v2';
const STORAGE_KEY_DEPLOYMENTS = 'farmsfresh_deployments_v2';

interface SiteContentContextValue {
  publishedContent: SiteContent;
  previewContent: SiteContent | null;
  activeContent: SiteContent;
  versions: SiteVersionRecord[];
  proposals: AiProposal[];
  deployments: DeploymentRecord[];
  isSyncing: boolean;
  storageMode: 'firebase' | 'local';
  setPreviewProposal: (proposal: AiProposal | null) => void;
  submitAiInstruction: (instruction: string) => Promise<AiProposal>;
  approveAndPublishProposal: (proposalId: string) => Promise<void>;
  rejectProposal: (proposalId: string) => void;
  rollbackToVersion: (versionId: string) => Promise<void>;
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
    customBlocks: raw.customBlocks ?? [],
    customPages: raw.customPages ?? [],
  };
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [publishedContent, setPublishedContent] = useState<SiteContent>(() =>
    normalizeContent(loadJson<Partial<SiteContent> | null>(STORAGE_KEY_CONTENT, null)),
  );
  const [versions, setVersions] = useState<SiteVersionRecord[]>(() =>
    loadJson<SiteVersionRecord[]>(STORAGE_KEY_VERSIONS, [
      {
        id: 'ver-1',
        version: 1,
        summary: 'Initial Phase 1 launch of TheFarmsFresh.com homepage',
        instruction: 'Build a homepage for TheFarmsFresh.com with a premium green design',
        createdAt: DEFAULT_SITE_CONTENT.updatedAt,
        author: 'System Seed',
        snapshot: DEFAULT_SITE_CONTENT,
      },
    ]),
  );
  const [proposals, setProposals] = useState<AiProposal[]>(() =>
    loadJson<AiProposal[]>(STORAGE_KEY_PROPOSALS, []),
  );
  const [deployments, setDeployments] = useState<DeploymentRecord[]>(() =>
    loadJson<DeploymentRecord[]>(STORAGE_KEY_DEPLOYMENTS, [
      {
        id: 'dep-1',
        version: 1,
        environment: 'production',
        status: 'live',
        url: 'https://thefarmsfresh.com',
        summary: 'Initial Phase 1 homepage deployment',
        deployedAt: DEFAULT_SITE_CONTENT.updatedAt,
      },
    ]),
  );
  const [previewProposal, setPreviewProposal] = useState<AiProposal | null>(null);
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
          setPublishedContent(normalizeContent(snap.data() as Partial<SiteContent>));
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
    localStorage.setItem(STORAGE_KEY_CONTENT, JSON.stringify(publishedContent));
  }, [publishedContent]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_VERSIONS, JSON.stringify(versions));
  }, [versions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PROPOSALS, JSON.stringify(proposals));
  }, [proposals]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_DEPLOYMENTS, JSON.stringify(deployments));
  }, [deployments]);

  async function persistPublished(nextContent: SiteContent, versionRecord: SiteVersionRecord) {
    setPublishedContent(nextContent);
    setVersions((prev) => [versionRecord, ...prev]);

    const newDeployment: DeploymentRecord = {
      id: `dep-${Date.now()}`,
      version: nextContent.version,
      environment: 'production',
      status: 'live',
      url: 'https://thefarmsfresh.com',
      summary: versionRecord.summary,
      deployedAt: new Date().toISOString(),
    };

    setDeployments((prev) => [
      newDeployment,
      ...prev.map((d) => ({ ...d, status: 'superseded' as const })),
    ]);

    if (isFirebaseConfigured && db) {
      setIsSyncing(true);
      try {
        await setDoc(doc(db, 'site_content', 'published'), nextContent);
        await setDoc(doc(db, 'site_versions', versionRecord.id), versionRecord);
      } catch {
        // Local persistence still succeeds
      } finally {
        setIsSyncing(false);
      }
    }
  }

  async function submitAiInstruction(instruction: string): Promise<AiProposal> {
    const proposal = await generateWebsiteProposal(instruction, publishedContent);
    setProposals((prev) => [proposal, ...prev]);
    return proposal;
  }

  async function approveAndPublishProposal(proposalId: string): Promise<void> {
    const target = proposals.find((p) => p.id === proposalId);
    if (!target) return;

    const versionRecord: SiteVersionRecord = {
      id: `ver-${Date.now()}`,
      version: target.proposedContent.version,
      summary: target.summary,
      instruction: target.instruction,
      createdAt: new Date().toISOString(),
      author: 'Admin Studio',
      snapshot: target.proposedContent,
    };

    await persistPublished(target.proposedContent, versionRecord);
    setProposals((prev) =>
      prev.map((p) => (p.id === proposalId ? { ...p, status: 'approved' } : p)),
    );
    if (previewProposal?.id === proposalId) {
      setPreviewProposal(null);
    }
  }

  function rejectProposal(proposalId: string): void {
    setProposals((prev) =>
      prev.map((p) => (p.id === proposalId ? { ...p, status: 'rejected' } : p)),
    );
    if (previewProposal?.id === proposalId) {
      setPreviewProposal(null);
    }
  }

  async function rollbackToVersion(versionId: string): Promise<void> {
    const target = versions.find((v) => v.id === versionId);
    if (!target) return;

    const restored: SiteContent = {
      ...normalizeContent(structuredClone(target.snapshot)),
      version: publishedContent.version + 1,
      updatedAt: new Date().toISOString(),
    };
    const versionRecord: SiteVersionRecord = {
      id: `ver-${Date.now()}`,
      version: restored.version,
      summary: `Rolled back to v${target.version} (${target.summary})`,
      instruction: `Rollback to version ${target.version}`,
      createdAt: restored.updatedAt,
      author: 'Admin Studio',
      snapshot: restored,
    };
    await persistPublished(restored, versionRecord);
  }

  async function resetToDefault(): Promise<void> {
    const resetContent: SiteContent = {
      ...structuredClone(DEFAULT_SITE_CONTENT),
      version: publishedContent.version + 1,
      updatedAt: new Date().toISOString(),
    };
    const versionRecord: SiteVersionRecord = {
      id: `ver-${Date.now()}`,
      version: resetContent.version,
      summary: 'Reset site content to default Phase 1 seed',
      instruction: 'Reset to default homepage',
      createdAt: resetContent.updatedAt,
      author: 'Admin Studio',
      snapshot: resetContent,
    };
    await persistPublished(resetContent, versionRecord);
  }

  return (
    <SiteContentContext.Provider
      value={{
        publishedContent,
        previewContent: previewProposal?.proposedContent ?? null,
        activeContent: previewProposal?.proposedContent ?? publishedContent,
        versions,
        proposals,
        deployments,
        isSyncing,
        storageMode: isFirebaseConfigured ? 'firebase' : 'local',
        setPreviewProposal,
        submitAiInstruction,
        approveAndPublishProposal,
        rejectProposal,
        rollbackToVersion,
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
