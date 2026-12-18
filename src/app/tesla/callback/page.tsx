import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EV Plus Auto Rentals LLC",
  robots: { index: false, follow: false },
};

export default function TeslaCallback() {
  return (
    <main style={{ padding: "72px 6vw", maxWidth: 720, margin: "0 auto" }}>
      <h1>EV Plus Auto Rentals LLC</h1>
      <p>Authorization callback for the EV Plus Auto Rentals Charging application.</p>
      <p>
        If you reached this page after approving access, you can close this tab.
        Questions: <a href="mailto:info@evplusautorentals.com">info@evplusautorentals.com</a>
      </p>
    </main>
  );
}
