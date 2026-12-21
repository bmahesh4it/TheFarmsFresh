/**
 * Firebase Cloud Function blueprint for the FarmsFresh Full-Code AI Website Agent.
 *
 * End-to-End Flow:
 * 1. Admin submits a natural-language instruction from /admin (with Firebase Auth ID token).
 * 2. Cloud Function verifies `decodedToken.admin === true`.
 * 3. AI Code Agent reads the repo tree from GitHub, generates validated file patches
 *    (new pages, layout updates, new React components, or code modifications),
 *    and opens a Pull Request on a new branch `ai-agent/<proposalId>`.
 * 4. GitHub Actions automatically builds the PR and deploys an isolated
 *    Firebase Hosting Preview Channel URL, posting it back to Firestore `ai_change_requests/{id}`.
 * 5. Admin inspects the live preview URL and code diff in /admin, then clicks
 *    "Approve & Deploy Live" -> Cloud Function merges the PR -> GitHub Actions deploys
 *    the complete website to TheFarmsFresh.com.
 */

export interface AgentCodePatchRequest {
  instruction: string;
  adminUid: string;
  baseBranch?: string;
}

export interface AgentFileOperation {
  path: string;
  action: 'create' | 'modify' | 'delete';
  content?: string;
  summary: string;
}

export interface AgentPullRequestResult {
  proposalId: string;
  branchName: string;
  pullRequestNumber: number;
  pullRequestUrl: string;
  previewChannelStatus: 'building' | 'ready' | 'failed';
  previewUrl?: string;
  files: AgentFileOperation[];
}

export const AGENT_PIPELINE_STEPS = [
  '1. Verify Firebase Auth admin custom claim',
  '2. Fetch current repository file tree & design tokens',
  '3. Generate typed React/TypeScript/Tailwind file patches via LLM tool-calling',
  '4. Validate TypeScript & security rules before committing',
  '5. Create GitHub branch & Pull Request with generated code patches',
  '6. Trigger GitHub Actions -> Firebase Hosting Preview Channel',
  '7. Await Admin approval in /admin -> Merge PR -> Deploy Live to TheFarmsFresh.com',
] as const;
