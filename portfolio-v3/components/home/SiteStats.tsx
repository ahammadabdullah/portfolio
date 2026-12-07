"use client";

import { useState } from "react";
import { useInView } from "react-intersection-observer";

interface Stats {
  jsKB: number;
  thirdParty: number;
  cookies: number;
  loadS: number;
}

// Real numbers from this visit's Performance API — nothing hardcoded.
function measure(): Stats {
  const resources = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  const js = resources.filter((r) => r.initiatorType === "script" || new URL(r.name).pathname.endsWith(".js"));
  return {
    jsKB: Math.round(js.reduce((sum, r) => sum + (r.encodedBodySize || r.decodedBodySize), 0) / 1024),
    thirdParty: resources.filter((r) => new URL(r.name).origin !== location.origin).length,
    cookies: document.cookie ? document.cookie.split(";").length : 0,
    loadS: nav && nav.loadEventEnd > 0 ? nav.loadEventEnd / 1000 : performance.now() / 1000,
  };
}

export default function SiteStats() {
  const [stats, setStats] = useState<Stats | null>(null);
  const { ref } = useInView({ triggerOnce: true, onChange: (inView) => inView && setStats(measure()) });

  const items = stats && [
    `${stats.jsKB} KB JavaScript`,
    `${stats.thirdParty} third-party requests`,
    `${stats.cookies} cookies`,
    `loaded in ${stats.loadS.toFixed(1)}s`,
  ];

  return (
    <p ref={ref} className="font-mono text-[11px] leading-relaxed text-text-secondary">
      <span className="uppercase tracking-widest">This page, measured in your browser just now: </span>
      {items ? items.join(" · ") : "measuring…"}
      {/* ponytail: dev bundles are unminified and compiled on demand, so numbers are inflated */}
      {process.env.NODE_ENV === "development" && items && " · (dev build, not representative)"}
    </p>
  );
}
