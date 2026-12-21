import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  Eye,
  FileCode2,
  History,
  Layout,
  Rocket,
  RotateCcw,
  Send,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const QUICK_PROMPTS = [
  {
    label: 'Build a New Page',
    prompt: 'Build a new page "Seasonal Harvest Calendar" with regenerative crop highlights',
  },
  {
    label: 'Change Homepage Layout',
    prompt: 'Change layout to centered hero, 2-column categories, and reorder articles first',
  },
  {
    label: 'Create FAQ Component',
    prompt: 'Create an FAQ component "Regenerative Farming Questions & Answers"',
  },
  {
    label: 'Create Impact Banner',
    prompt: 'Create a banner component "100% Soil-First Partner Farms Across Every Region"',
  },
  {
    label: 'Publish New Article',
    prompt: 'Add a new article titled "Why Morning-Harvested Greens Hold Twice the Vitamin C"',
  },
];

export function AdminStudioPage() {
  const {
    publishedContent,
    proposals,
    versions,
    deployments,
    storageMode,
    isSyncing,
    setPreviewProposal,
    submitAiInstruction,
    approveAndPublishProposal,
    rejectProposal,
    rollbackToVersion,
    resetToDefault,
  } = useSiteContent();

  const [instruction, setInstruction] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [expandedCodeId, setExpandedCodeId] = useState<string | null>(null);
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!instruction.trim() || submitting) return;
    setSubmitting(true);
    try {
      const created = await submitAiInstruction(instruction.trim());
      setExpandedCodeId(created.id);
      setInstruction('');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f3efe6] text-[#14261c]">
      {/* Top Admin Bar */}
      <header className="border-b border-[#143628]/10 bg-[#143628] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2f7556]/40 text-[#dfa244]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-bold">
                FarmsFresh AI Website Agent Studio
              </h1>
              <p className="text-xs text-[#d8e5dc]">
                Build pages • Change layouts • Create components • Modify code • Preview & Deploy
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-[#d8e5dc]">
              {storageMode === 'firebase' ? (
                <>
                  <Cloud className="h-3.5 w-3.5 text-[#dfa244]" />
                  Firebase Connected
                </>
              ) : (
                <>
                  <Database className="h-3.5 w-3.5 text-[#dfa244]" />
                  Local Sandbox Mode
                </>
              )}
              {isSyncing && ' • Syncing…'}
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#dfa244] px-4 py-2 text-xs font-semibold text-[#0d2118] hover:bg-[#e8b35d]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Live Site (v{publishedContent.version})
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: AI Prompt Composer & Code/Preview Proposal Queue */}
        <div className="space-y-8 lg:col-span-8">
          <section className="rounded-3xl border border-[#143628]/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-editorial text-2xl font-semibold text-[#143628]">
                Instruct the AI Website Agent
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#edf4ef] px-3 py-1 text-[11px] font-semibold text-[#2f7556]">
                <Layout className="h-3.5 w-3.5" />
                {publishedContent.customPages.length} AI Pages •{' '}
                {publishedContent.customBlocks.length} AI Components
              </span>
            </div>
            <p className="mt-1 text-sm text-[#143628]/70">
              Describe new pages, layout changes, components, or code edits in ordinary language.
              Inspect generated code patches, preview live, and approve to deploy.
            </p>

            <form onSubmit={handleSubmit} className="mt-5">
              <textarea
                rows={3}
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                placeholder='e.g. Build a new page "Farm Partners" or Change layout to centered hero and 2-column categories'
                className="w-full rounded-2xl border border-[#143628]/20 bg-[#faf8f4] p-4 text-sm text-[#143628] placeholder:text-[#143628]/45 focus:border-[#2f7556] focus:outline-none"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#143628]/60">
                  All changes require your preview & approval before deployment.
                </span>
                <button
                  type="submit"
                  disabled={submitting || !instruction.trim()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#143628] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#235c44] disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Building Proposal…' : 'Generate Build & Code Patch'}
                </button>
              </div>
            </form>

            <div className="mt-5 border-t border-[#143628]/10 pt-4">
              <p className="text-xs font-semibold tracking-wider text-[#2f7556] uppercase">
                Try Full-Website Capabilities
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {QUICK_PROMPTS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setInstruction(item.prompt)}
                    className="rounded-full border border-[#143628]/15 bg-[#edf4ef] px-3.5 py-1.5 text-xs font-semibold text-[#143628] transition-colors hover:bg-[#d8e5dc]"
                  >
                    + {item.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Proposals & Code Patch Review */}
          <section className="rounded-3xl border border-[#143628]/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-editorial text-xl font-semibold text-[#143628]">
              Build Proposals, Code Patches & Approval Queue
            </h2>

            {proposals.length === 0 ? (
              <p className="mt-4 rounded-2xl bg-[#faf8f4] p-6 text-sm text-[#143628]/65">
                No proposals yet. Click a quick capability above or type an instruction to build a
                page, change layouts, create a component, or modify code.
              </p>
            ) : (
              <div className="mt-5 space-y-5">
                {proposals.map((proposal) => {
                  const showCode = expandedCodeId === proposal.id;
                  return (
                    <div
                      key={proposal.id}
                      className="rounded-2xl border border-[#143628]/15 bg-[#faf8f4] p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                                proposal.status === 'pending'
                                  ? 'bg-[#dfa244]/25 text-[#8a5b14]'
                                  : proposal.status === 'approved'
                                    ? 'bg-[#2f7556]/20 text-[#143628]'
                                    : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {proposal.status}
                            </span>
                            <span className="rounded-full bg-[#143628]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#143628] uppercase">
                              {proposal.capability}
                            </span>
                          </div>
                          <h3 className="mt-2 text-sm font-semibold text-[#143628]">
                            “{proposal.instruction}”
                          </h3>
                        </div>
                        <span className="text-xs font-medium text-[#143628]/60">
                          Target v{proposal.proposedContent.version}
                        </span>
                      </div>

                      <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-[#143628]/80">
                        {proposal.changes.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>

                      {/* Code Patch Inspector */}
                      {proposal.filePatches && proposal.filePatches.length > 0 && (
                        <div className="mt-4">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedCodeId(showCode ? null : proposal.id)
                            }
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2f7556] hover:text-[#143628]"
                          >
                            <Code2 className="h-3.5 w-3.5" />
                            {showCode ? 'Hide' : 'Inspect'} Code Patches (
                            {proposal.filePatches.length}{' '}
                            {proposal.filePatches.length === 1 ? 'file' : 'files'})
                          </button>

                          {showCode && (
                            <div className="mt-3 space-y-3">
                              {proposal.filePatches.map((patch) => (
                                <div
                                  key={patch.path}
                                  className="overflow-hidden rounded-xl border border-[#143628]/15 bg-[#0d2118] text-[#d8e5dc]"
                                >
                                  <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2 text-[11px]">
                                    <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-white">
                                      <FileCode2 className="h-3.5 w-3.5 text-[#dfa244]" />
                                      {patch.path}
                                    </span>
                                    <span className="rounded bg-[#2f7556]/40 px-2 py-0.5 text-[10px] font-bold text-[#dfa244] uppercase">
                                      {patch.action}
                                    </span>
                                  </div>
                                  <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed">
                                    <code>{patch.codeSnippet}</code>
                                  </pre>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {proposal.status === 'pending' && (
                        <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[#143628]/10 pt-4">
                          <button
                            type="button"
                            onClick={() => {
                              setPreviewProposal(proposal);
                              navigate(proposal.previewRoute || '/');
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#143628]/25 bg-white px-4 py-2 text-xs font-semibold text-[#143628] hover:bg-[#edf4ef]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Live Preview ({proposal.previewRoute || '/'})
                          </button>
                          <button
                            type="button"
                            onClick={() => void approveAndPublishProposal(proposal.id)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#143628] px-4 py-2 text-xs font-semibold text-white hover:bg-[#235c44]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#dfa244]" />
                            Approve & Deploy Live
                          </button>
                          <button
                            type="button"
                            onClick={() => rejectProposal(proposal.id)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Deployments & Version History */}
        <aside className="space-y-6 lg:col-span-4">
          <section className="rounded-3xl border border-[#143628]/10 bg-white p-6 shadow-sm">
            <h2 className="font-editorial flex items-center gap-2 text-xl font-semibold text-[#143628]">
              <Rocket className="h-5 w-5 text-[#2f7556]" />
              Deployments
            </h2>
            <div className="mt-4 space-y-3">
              {deployments.slice(0, 4).map((dep) => (
                <div
                  key={dep.id}
                  className="rounded-2xl border border-[#143628]/10 bg-[#faf8f4] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#143628]">
                      v{dep.version} • {dep.environment}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        dep.status === 'live'
                          ? 'bg-[#2f7556]/20 text-[#143628]'
                          : 'bg-[#143628]/10 text-[#143628]/60'
                      }`}
                    >
                      {dep.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#143628]/75">{dep.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-[#143628]/10 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial flex items-center gap-2 text-xl font-semibold text-[#143628]">
                <History className="h-5 w-5 text-[#2f7556]" />
                Version History
              </h2>
              <button
                type="button"
                onClick={() => void resetToDefault()}
                className="text-xs font-semibold text-[#2f7556] hover:underline"
              >
                Reset Seed
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {versions.map((ver, index) => (
                <div
                  key={ver.id}
                  className="rounded-2xl border border-[#143628]/10 bg-[#faf8f4] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#143628]">
                      v{ver.version} {index === 0 ? '• Active' : ''}
                    </span>
                    <span className="text-[11px] text-[#143628]/55">
                      {new Date(ver.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#143628]/80">
                    {ver.summary}
                  </p>
                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => void rollbackToVersion(ver.id)}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#2f7556] hover:text-[#143628]"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Restore & Redeploy
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
}
