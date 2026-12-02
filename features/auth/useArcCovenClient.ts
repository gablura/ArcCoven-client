"use client";

import { useMemo } from "react";
import { useAuth } from "./useAuth";
import { createArcCovenClient, type ArcCovenClient } from "@/lib/arccoven-api";

/**
 * Builds the ArcCoven server client from the current session:
 * Clerk sessions exchange per-org scoped tokens transparently,
 * API-key sessions pass the service key through.
 */
export function useArcCovenClient(): ArcCovenClient {
  const { getToken, token: serviceToken, user } = useAuth();
  const authMethod = user?.authMethod;

  return useMemo(
    () =>
      createArcCovenClient({
        getClerkToken: async () => {
          if (authMethod === "api_key") return null;
          return getToken();
        },
        getServiceKey: () => (authMethod === "api_key" ? serviceToken : null),
      }),
    [getToken, serviceToken, authMethod],
  );
}
