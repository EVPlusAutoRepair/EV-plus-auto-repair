"use client";

import type { ReactNode } from "react";

// Hub-card click tracking (Nov 23, 2026): GA4 `hub_card_click` events so
// /service and /collision can be judged on card click-through instead of
// engagement time, which is the wrong metric for a hub page.
// Params: page ("service" | "collision"), card (card title), href.
// Fire-and-forget — never let analytics break navigation.
export default function TrackedLink({
  href,
  page,
  card,
  className,
  children,
}: {
  href: string;
  page: "service" | "collision";
  card: string;
  className?: string;
  children: ReactNode;
}) {
  const onClick = () => {
    try {
      const w = window as unknown as {
        gtag?: (command: string, event: string, params?: Record<string, string>) => void;
      };
      w.gtag?.("event", "hub_card_click", { page, card, href });
    } catch {}
  };
  return (
    <a className={className} href={href} onClick={onClick}>
      {children}
    </a>
  );
}
