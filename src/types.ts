// Mirrors static/panel/src/types.ts. Keep both in sync.

export type SeatStatus = 'present' | 'silent' | 'missing';
export type EvidenceKind = 'jira' | 'service' | 'page' | 'goal';

export interface EvidenceItem {
  kind: EvidenceKind;
  key?: string;
  title: string;
  url?: string;
}

export interface EvidenceGroup {
  kind: EvidenceKind;
  count: number;
  label: string;
  items: EvidenceItem[];
}

export interface Contact {
  name: string;
  role?: string;
  accountId?: string;
}

export interface Seat {
  id: string;
  team: string;
  monogram: string;
  status: SeatStatus;
  reason: string;
  evidence: EvidenceGroup[];
  contacts: Contact[];
  engagement: { viewed: boolean; commented: boolean; author?: boolean; read?: boolean; following?: boolean };
}

export interface Analysis {
  pageId: string;
  pageTitle: string;
  pageStatus: 'draft' | 'in-review' | 'decided';
  isDecision: boolean;
  subjects: string[];
  seats: Seat[];
  analyzedAt: string;
  /** Where engagement data came from. "graph" means the Teamwork Graph answered. */
  signals?: { reading: 'graph' | 'unavailable'; teams: 'graph' | 'projects' };
  /** True when today's AI budget for the site is used up and this is the last stored result. */
  limited?: boolean;
}

export interface InviteDraft {
  seatId: string;
  team: string;
  /** "invite" for teams that have not joined, "nudge" for teams that read the page but stayed quiet. */
  kind?: 'invite' | 'nudge';
  recipients: Contact[];
  message: string;
}
