"use client";

import { usePathname } from "next/navigation";

export default function MobileCallBar() {
  const pathname = usePathname();
  // On /book the sticky bar competes with Continue/Send, and its Book Now
  // button just reloads the booking page (Clarity, Dec 21, 2026).
  if (pathname === "/book") return null;
  return (
    <div className="mobile-callbar">
      <a href="tel:+18182817757" className="mcb-call">
        <span aria-hidden="true">📞</span> Call
      </a>
      <a href="sms:+18182817757" className="mcb-text">
        <span aria-hidden="true">💬</span> Text
      </a>
      <a href="/book" className="mcb-book">Book Now</a>
    </div>
  );
}
