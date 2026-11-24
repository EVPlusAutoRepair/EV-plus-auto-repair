"use client";

import { useEffect } from "react";

// GA4 engagement instrumentation for blog posts (Nov 23, 2026).
// GA4's automatic scroll event only fires at 90%, and its 10-second
// engagement bar made every post read 0s in the Nov 16-22 report — these
// events show real reading instead:
// - `blog_scroll` at 25/50/75/90% scroll depth (params: slug, scroll_depth)
// - `blog_read` after 30 seconds on the page (params: slug)
// Fire-and-forget — never let analytics break a page.
export default function BlogEngagement({ slug }: { slug: string }) {
  useEffect(() => {
    const fired = new Set<number>();
    const track = (event: string, params: Record<string, string>) => {
      try {
        const w = window as unknown as {
          gtag?: (command: string, event: string, params?: Record<string, string>) => void;
        };
        w.gtag?.("event", event, params);
      } catch {}
    };
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      const pct = ((window.scrollY + window.innerHeight) / doc.scrollHeight) * 100;
      for (const t of [25, 50, 75, 90]) {
        if (pct >= t && !fired.has(t)) {
          fired.add(t);
          track("blog_scroll", { slug, scroll_depth: String(t) });
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const timer = window.setTimeout(() => track("blog_read", { slug }), 30000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [slug]);

  return null;
}
