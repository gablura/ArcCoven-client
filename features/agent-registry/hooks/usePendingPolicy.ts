"use client";

import { useQuery } from "@tanstack/react-query";
import { useArcCovenClient } from "@/features/auth/useArcCovenClient";
import type { PendingPolicyView } from "@/lib/arccoven-api";

export function usePendingPolicy(agentAddress: string) {
  const api = useArcCovenClient();
  return useQuery({
    queryKey: ["policies", "pending", agentAddress],
    queryFn: () => api.getPendingPolicy(agentAddress).then((r) => r.pending),
    enabled: !!agentAddress,
    staleTime: 1000 * 30,
    refetchInterval: 30000, // Poll every 30s to catch when it becomes ready
  });
}