"use client";

import { useQuery } from "@tanstack/react-query";
import { useArcCovenClient } from "@/features/auth/useArcCovenClient";
import { approvalKeys } from "../constants/queryKeys";

export function useApprovalQueue(orgId: string) {
  const api = useArcCovenClient();
  return useQuery({
    queryKey: approvalKeys.queue(orgId),
    queryFn: () => api.listApprovals(orgId),
    enabled: !!orgId,
    staleTime: 1000 * 10,
  });
}
