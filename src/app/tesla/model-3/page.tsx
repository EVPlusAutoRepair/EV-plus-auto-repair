import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import FaqSchema from "@/components/FaqSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  alternates: { canonical: "https://evplusautorepair.com/tesla/model-3" },
  title: "Tesla Model 3 Collision & Service Repair in Los Angeles | EV+ Auto Repair",
  description: "Model 3 collision repair, suspension, diagnostics and service in Sun Valley, Los Angeles. Parts in stock or sourced for your Tesla, insurance handled, 12-month labor warranty.",
};

const faqs = [
  {
    "q": "Do you use genuine Tesla parts on Model 3?",
    "a": "Parts may be in stock, ordered through Tesla's EPC catalog, or sourced through other channels, including used materials where appropriate; your estimate shows the part type."
  },
  {
    "q": "Are you Tesla-certified?",
    "a": "No. Not affiliated with, approved by, endorsed by, or sponsored by Tesla, Inc."
  },
  {
    "q": "Can you calibrate cameras after a bumper repair?",
    "a": "Calibration is outsourced to a specialist; we arrange it and verify."
  },
  {
    "q": "How much is a control arm?",
    "a": "Price depends on year and model and what inspection finds; we quote from the car, not a published number. We replace the control arm assembly, not just a bushing."
  }
];
const sections: { h: string | null; items: [string, string][] }[] = [
  {
    "h": null,
    "items": [
      [
        "p",
        "EV+ Auto Repair is a family-owned Tesla service and collision shop in Sun Valley. Service and maintenance at EV+ is Tesla-only, and the Model 3 is one of the cars we see most \u2014 for collision concerns, suspension, 12V battery concerns and everyday service."
      ],
      [
        "p",
        "We are independent and certified through BAR, the California Department of Consumer Affairs, Bureau of Automotive Repair, and not Tesla-certified. Parts may already be in stock, be ordered through Tesla's EPC catalog, or be sourced through other channels, including used materials where appropriate, and your estimate shows the part type. Camera calibration after collision work is outsourced to a specialist \u2014 we arrange it as part of the repair and verify the result."
      ]
    ]
  },
  {
    "h": "Model 3 collision repair",
    "items": [
      [
        "p",
        "Front and rear bumper damage, doors, fenders, quarter panels, hoods and structural damage are repaired or replaced based on teardown findings, not a guess from photos alone. We handle the insurance claim, supplements for hidden damage, paint matching, pre- and post-repair scans, and calibration verification. In California, the choice of repair shop is yours."
      ],
      [
        "p",
        "Our sister company EV+ Auto Rentals LLC operates from the same address, so a rental can be arranged around your repair, subject to availability and claim coverage."
      ]
    ]
  },
  {
    "h": "Model 3 service and diagnostics",
    "items": [
      [
        "p",
        "Common Model 3 visits include suspension, 12V battery and collision concerns, plus control-arm concerns, noises and vibrations, brake service, cabin filters and radiator/condenser cleaning, coolant leaks, door handles and window regulators."
      ],
      [
        "p",
        "Diagnostics are two tracks. Smaller mechanical/visual concerns \u2014 suspension, 12V battery, radiator, collision concerns \u2014 start with a free 1-hour inspection. Air conditioning, Toolbox/software and complex electrical problems use our paid Diagnostic & Error Code Testing appointment, $180 fee, and we may need the car up to 48 hours."
      ],
      [
        "p",
        "We do not do glass work, and we do not offer pre-purchase or warranty inspections."
      ],
      [
        "p",
        "Four-wheel alignments are outsourced to a specialist \u2014 we arrange it as part of the repair and verify the report."
      ],
      [
        "p",
        "EV+ Auto Repair is independent and certified through BAR, the California Department of Consumer Affairs, Bureau of Automotive Repair."
      ]
    ]
  }
];

export default function PageTeslaModel3() {
  return (
    <>
      <SiteNav />
      <FaqSchema faqs={faqs} />
      <div className="page-hero">
        <div className="wrap" style={{ paddingBottom: 0 }}><Breadcrumbs trail={[{ label: "Tesla", href: "/service" }, { label: "Tesla Model 3 repair in Los Angeles" }]} /></div>
        <div className="wrap">
          <div className="kicker">Tesla</div>
          <h1>Tesla Model 3 repair in Los Angeles</h1>
        </div>
      </div>
      <section>
        <div className="wrap">
          {sections.map((sec, i) => (
            <div key={i} style={{ marginTop: i === 0 ? 0 : 48 }}>
              {sec.h ? <h2>{sec.h}</h2> : null}
              {sec.items.map(([kind, text], j) => kind === "li" ? <p className="lede" key={j} style={{ marginTop: 10 }}>• {text}</p> : <p className="lede" key={j} style={{ marginTop: 14 }}>{text}</p>)}
            </div>
          ))}
          <div className="faq">
            {faqs.map((f) => (<div className="faq-item" key={f.q}><h4>{f.q}</h4><p>{f.a}</p></div>))}
          </div>
          <div style={{ marginTop: 48 }}>
            <div className="kicker">Related</div>
            <p className="lede">
              <a href="/terms/warranty" style={{ color: "var(--acc)" }}>12-Month Labor Warranty</a>{" · "}
              <a href="/terms/payment-options" style={{ color: "var(--acc)" }}>Payment Options</a>{" · "}
              <a href="/terms/parts-sourcing" style={{ color: "var(--acc)" }}>Parts Sourcing</a>{" · "}
              <a href="/collision/supplements" style={{ color: "var(--acc)" }}>Supplements</a>{" · "}
              <a href="/collision/deductible" style={{ color: "var(--acc)" }}>Deductible</a>{" · "}
              <a href="/collision/total-loss" style={{ color: "var(--acc)" }}>Total Loss</a>{" · "}
              <a href="/tesla/model-3" style={{ color: "var(--acc)" }}>Model 3</a>{" · "}
              <a href="/tesla/model-y" style={{ color: "var(--acc)" }}>Model Y</a>
            </p>
          </div>
          <div className="cta-band">
            <h2>Questions? Talk to EV+ Auto Repair.</h2>
            <div className="hero-ctas">
              <a className="btn" href="/book?lane=service">Book Now</a>
              <a className="btn btn-ghost" href="tel:+18182817757">Call/text (818) 281-7757</a>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
