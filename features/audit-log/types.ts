import type { AuditEvent as ArcCovenAuditEvent } from "@/lib/arccoven-api";

export type AuditEvent = ArcCovenAuditEvent;

export interface AuditPageResponse {
  data: AuditEvent[];
  hasMore: boolean;
  nextCursor: string | null;
}
