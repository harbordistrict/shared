// ── Enums / Literals ─────────────────────────────────────────────────────────

export type OrgRole = 'owner' | 'admin' | 'member';

export type JobStatus =
  | 'pending'
  | 'queued'
  | 'running'
  | 'completed'
  | 'failed'
  | 'cancelled';

export type CreditTxType =
  | 'PURCHASE'
  | 'ADMIN_GRANT'
  | 'JOB_RESERVE'
  | 'JOB_SETTLE'
  | 'JOB_REFUND';

// ── API Response Types ───────────────────────────────────────────────────────

export interface ApiUser {
  id: string;
  email: string;
  name: string | null;
  systemAdmin: boolean;
  createdAt: string;
}

export interface ApiOrg {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
}

export interface ApiOrgMembership {
  orgId: string;
  orgName: string;
  orgSlug: string;
  role: OrgRole;
}

export interface ApiModel {
  id: string;
  slug: string;
  name: string;
  provider: string;
  modality: string;
  mode: string;
  description: string | null;
  tags: string[];
  costPerRun: string;
  creditsPerMin: string | null;
  year: number | null;
  licenseType: string | null;
  isActive: boolean;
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
  creditCost: string;
  createdAt: string;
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
  user?: { name: string | null; email: string };
  body: string;
  createdAt: string;
}

// ── Auth Response Types ──────────────────────────────────────────────────────

export interface AuthMeResponse {
  user: ApiUser;
  memberships: ApiOrgMembership[];
  creditBalance: string;
}

// ── Aliases (frontend uses these names) ──────────────────────────────────

export type AIModel = ApiModel;

// ── Pagination ───────────────────────────────────────────────────────────────

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}
