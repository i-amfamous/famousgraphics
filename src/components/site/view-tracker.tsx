"use client";

import { useEffect, useRef } from "react";

export function ViewTracker({ projectId }: { projectId: number }) {
  const recorded = useRef(false);
  useEffect(() => {
    if (recorded.current) return;
    recorded.current = true;
    void fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId, eventType: "view" }),
      keepalive: true,
    }).catch(() => {});
  }, [projectId]);
  return null;
}
