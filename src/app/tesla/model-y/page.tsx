import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import FaqSchema from "@/components/FaqSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  alternates: { canonical: "https://evplusautorepair.com/tesla/model-y" },
  title: "Tesla Model Y Collision & Service Repair in Los Angeles | EV+ Auto Repair",
  description: "Model Y collision repair, suspension, diagnostics and service in Sun Valley, Los Angeles. Insurance handled, parts in stock or sourced for your Tesla, rentals on site.",
};

const faqs = [
  {
    "q": "My Model Y was rear-ended. What happens first?",
    "a": "Book the accident lane or call/text photos. We inspect/tear down, document hidden damage, and work with your insurer on estimate and supplements."
  },
  {
    "q": "Do I get a rental?",
    "a": "Rentals are through EV+ Auto Rentals LLC at the same address, subject to availability and your coverage."
  },
  {
    "q": "Control arm price?",
    "a": "Depends on year/model and inspection; no published price. Full control arm replacement, never bushing-only."
  },
  {
    "q": "Warranty?",
    "a": "12-month labor warranty from Client Pickup. See /warranty."
  }
];
const sections: { h: string | null; items: [string, string][] }[] = [
  {
    "h": null,
    "items": [
      [
        "p",
        "The Model Y is the Tesla we see most at EV+ Auto Repair in Sun Valley \u2014 rear-end collisions, liftgate and quarter-panel damage, suspension, 12V battery and collision concerns, and family-car service. Service and maintenance at EV+ is Tesla-only. Our collision center also repairs other EVs and gas vehicles."
      ],
      [
        "p",
        "We are independent and certified through BAR, the California Department of Consumer Affairs, Bureau of Automotive Repair, not Tesla-certified, and not affiliated with, approved by, endorsed by, or sponsored by Tesla, Inc. Parts may already be in stock, be ordered through Tesla's EPC catalog, or be sourced through other channels, including used materials where appropriate. ADAS camera calibration is outsourced to a specialist; we arrange it as part of the repair and verify."
      ]
    ]
  },
  {
    "h": "Model Y collision repair",
    "items": [
      [
        "p",
        "Teardown first: bumpers, liftgate, quarter panels, doors, suspension pickup points and sensors are inspected for hidden damage before the repair plan is final. We submit supplements to the insurer when hidden damage is found, match paint, scan before and after, and verify calibration. Photo updates during repair, and one upfront authorization at drop-off so you are not asked to re-approve every stage while we communicate with your insurer."
      ],
      [
        "p",
        "Our sister company EV+ Auto Rentals LLC operates from the same address. Rental availability and insurance rental coverage are confirmed for your claim; rental billing is separate from repair billing."
      ]
    ]
  },
  {
    "h": "Model Y service and diagnostics",
    "items": [
      [
        "p",
        "Common Model Y visits include suspension, 12V battery and collision concerns, plus control arms, brakes, cabin filters, radiator/condenser cleaning, coolant leaks, noises/vibrations, and door and latch concerns."
      ],
      [
        "p",
        "Two diagnostic tracks: free 1-hour inspection for smaller mechanical/visual concerns including suspension, 12V, radiator and collision concerns; paid Diagnostic & Error Code Testing for AC, Toolbox/software and complex problems, $180 fee, car may be needed up to 48 hours. No glass work. No pre-purchase or warranty inspections."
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

export default function PageTeslaModelY() {
  return (
    <>
      <SiteNav />
      <FaqSchema faqs={faqs} />
      <div className="page-hero">
        <div className="wrap" style={{ paddingBottom: 0 }}><Breadcrumbs trail={[{ label: "Tesla", href: "/service" }, { label: "Tesla Model Y repair in Los Angeles" }]} /></div>
        <div className="wrap">
          <div className="kicker">Tesla</div>
          <h1>Tesla Model Y repair in Los Angeles</h1>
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
