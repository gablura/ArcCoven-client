"use client";

import { useQuery } from "@tanstack/react-query";
import { useArcCovenClient } from "@/features/auth/useArcCovenClient";
import { agentKeys } from "../constants/queryKeys";

export function useAgentDetail(address: string) {
  const api = useArcCovenClient();
  return useQuery({
    queryKey: agentKeys.detail(address),
    queryFn: () => api.getAgent(address),
    enabled: !!address,
    staleTime: 1000 * 15,
  });
}
