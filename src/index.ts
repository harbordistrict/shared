// ── Enums / Literals ─────────────────────────────────────────────────────────

export type OrgRole = 'owner' | 'admin' | 'member' | 'viewer';

export type JobStatus =
  | 'pending'
  | 'queued'
  | 'running'
  | 'completed'
  | 'failed'
  | 'cancelled'
  | 'timed_out';

export type CreditTxType =
  | 'PURCHASE'
  | 'ADMIN_GRANT'
  | 'JOB_RESERVE'
  | 'JOB_SETTLE'
  | 'JOB_REFUND'
  | 'JOB_CHARGE'
  | 'TOP_UP';

export type CreditLedgerType = CreditTxType;

// ── API Response Types ───────────────────────────────────────────────────────

export interface ApiUser {
  id: string;
  email: string;
  displayName: string | null;
  avatarUrl: string | null;
  systemAdmin: boolean;
  createdAt: string;
}

export interface ApiOrg {
  id: string;
  name: string;
  slug: string;
  avatarUrl: string | null;
  createdBy: string | null;
  createdAt: string;
}

export interface ApiOrgMembership {
  orgId: string;
  orgName: string;
  orgSlug: string;
  role: OrgRole;
}

export interface ApiOrgInvitation {
  id: string;
  orgId: string;
  email: string | null;
  token: string;
  role: OrgRole;
  invitedBy: string | null;
  acceptedAt: string | null;
  expiresAt: string;
  createdAt: string;
}

export interface ApiModel {
  id: string;
  slug: string;
  name: string;
  provider: string;
  mode: string;
  description: string | null;
  longDescription: string | null;
  tags: string[];
  costPerRun: string;
  creditsPerMin: string | null;
  version: string | null;
  year: number | null;
  licenseType: string | null;
  websiteUrl: string | null;
  paperUrl: string | null;
  huggingfaceUrl: string | null;
  inputs: ModelInput[];
  params: ModelParam[];
  outputs: ModelOutput[];
  examples: ModelExample[];
  runtimeConfig: { maxRuntimeSecs?: number; gpuMemoryGb?: number } | null;
  isActive: boolean;
  isPublic: boolean;
  isFavorited: boolean;
  createdAt: string;
}

export interface ApiJob {
  id: string;
  userId: string;
  orgId: string | null;
  modelId: string;
  model?: ApiModel;
  status: JobStatus;
  inputPayload: Record<string, unknown>;
  resultPayload: Record<string, unknown> | null;
  runtimeOverride: Record<string, unknown> | null;
  creditCost: string;
  estimatedCredits: string | null;
  actualCredits: string | null;
  runtimeSeconds: number | null;
  errorMessage: string | null;
  createdAt: string;
  queuedAt: string | null;
  startedAt: string | null;
  completedAt: string | null;
}

export interface ApiCreditTx {
  id: string;
  userId: string;
  type: CreditTxType;
  amount: string;
  description: string | null;
  jobId: string | null;
  createdAt: string;
}

export interface ApiComment {
  id: string;
  jobId: string;
  userId: string;
  orgId: string | null;
  parentId: string | null;
  anchor: string | null;
  user?: { displayName: string | null; email: string };
  body: string;
  createdAt: string;
}

// ── Auth Response Types ──────────────────────────────────────────────────────

export interface AuthMeResponse {
  user: ApiUser;
  memberships: ApiOrgMembership[];
  creditBalance: string;
}

// ── Model Schema Types ──────────────────────────────────────────────────────

export interface ModelInput {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'boolean' | 'select' | 'file' | 'image' | 'audio';
  required?: boolean;
  description?: string;
  placeholder?: string;
  maxLength?: number;
  default?: unknown;
  accept?: string;
  multiple?: boolean;
  options?: { label: string; value: string }[];
}

export interface ModelParam {
  key: string;
  label: string;
  type: 'slider' | 'number' | 'integer' | 'boolean' | 'select' | 'text';
  description?: string;
  default: unknown;
  group?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: { label: string; value: unknown }[];
}

export interface ModelOutput {
  key: string;
  label: string;
  type: 'text' | 'markdown' | 'code' | 'image_url' | 'audio_url' | 'video_url' | 'file_download' | 'json';
}

export interface ModelExample {
  title: string;
  inputs: Record<string, unknown>;
  params?: Record<string, unknown>;
  output?: Record<string, unknown>;
}

// ── Progress Events ─────────────────────────────────────────────────────────

export interface ProgressEvent {
  jobId: string;
  status: JobStatus;
  progress?: number;
  message?: string;
}

// ── Queue / Callback Types ──────────────────────────────────────────────────

export interface QueuedJob {
  jobId: string;
  userId: string;
  modelSlug: string;
  imageTag: string;
  provider?: string;       // "docker" (default when absent) | "ollama"
  ollamaModel?: string;    // Ollama model name, e.g. "tinyllama", only when provider is "ollama"
  mode: 'batch' | 'interactive';
  inputPayload: {
    prompt?: string;
    files?: { key: string; url: string; filename: string; contentType: string }[];
    params?: Record<string, unknown>;
  };
  runtimeConfig: {
    maxRuntimeSecs: number;
    gpuMemoryGb?: number;
    cpuCores?: number;
    memoryGb?: number;
    envVars: Record<string, string>;
  };
  callbackURL: string;
  queuedAt: string;
}

export interface JobCompletionReport {
  jobId: string;
  status: 'completed' | 'failed' | 'timed_out' | 'cancelled';
  runtimeSecs: number;
  outputPayload: Record<string, unknown> | null;
  errorMessage: string;
  completedAt: string;
}

// ── Aliases (frontend uses these names) ──────────────────────────────────

export type AIModel = ApiModel;
export type User = ApiUser;
export type Organization = ApiOrg;
export type OrgMembership = ApiOrgMembership;
export type OrgInvitation = ApiOrgInvitation;
export type Job = ApiJob;
export type CreditLedgerEntry = ApiCreditTx;

// ── Pagination ───────────────────────────────────────────────────────────────

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}
