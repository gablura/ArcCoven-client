"use client";

import { useQuery } from "@tanstack/react-query";
import { useArcCovenClient } from "@/features/auth/useArcCovenClient";
import { agentKeys } from "../constants/queryKeys";

export function useAgentList(orgId: string) {
  const api = useArcCovenClient();
  return useQuery({
    queryKey: agentKeys.list(orgId),
    queryFn: () => api.listAgents(orgId),
    enabled: !!orgId,
    staleTime: 1000 * 30,
  });
}
