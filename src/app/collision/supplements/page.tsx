import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import FaqSchema from "@/components/FaqSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  alternates: { canonical: "https://evplusautorepair.com/collision/supplements" },
  title: "Tesla Collision Supplements Explained | Hidden Damage & Insurance | EV+ Auto Repair",
  description: "Why Tesla collision estimates grow after teardown, how supplements work, and how EV+ Auto Repair documents hidden damage for insurer approval in Los Angeles.",
};

const faqs = [
  {
    "q": "Will I pay for supplement work?",
    "a": "Approved supplement items are paid by the insurer under your claim, subject to your deductible and policy. Anything not covered is explained before that work proceeds."
  },
  {
    "q": "Can you just fix hidden damage without telling insurance?",
    "a": "No \u2014 undocumented work risks non-payment and an incomplete repair. Documentation protects you and the car."
  },
  {
    "q": "Does a supplement mean the first estimate was wrong?",
    "a": "It means teardown found what photos could not show. That is normal in modern Tesla collision repair."
  },
  {
    "q": "Who chooses the shop?",
    "a": "In California, you do."
  }
];
const sections: { h: string | null; items: [string, string][] }[] = [
  {
    "h": null,
    "items": [
      [
        "p",
        "The first estimate is written from visible damage. A supplement is the additional, documented repair needed when teardown reveals hidden damage \u2014 bent brackets, cracked sensor mounts, damaged wiring, suspension or structural issues behind a bumper or panel that looked minor from outside."
      ],
      [
        "p",
        "A supplement is not a surprise upsell. It is photos, measurements, scans and line items submitted to the insurer for approval before that additional work proceeds."
      ]
    ]
  },
  {
    "h": "How EV+ handles supplements",
    "items": [
      [
        "li",
        "One upfront authorization. At drop-off/initial inspection you authorize teardown and repair with EV+ as your chosen shop, so we can communicate with your insurer without asking you to re-approve every stage."
      ],
      [
        "li",
        "Teardown and documentation. Damaged areas are opened, inspected and photographed. Pre-repair scan findings and calibration needs are recorded."
      ],
      [
        "li",
        "Supplement submitted. Hidden damage is written up with supporting photos/reports and sent to the insurer. Some insurers require prior portal approval before honoring a supplement \u2014 submitting correctly, before the work, protects your claim."
      ],
      [
        "li",
        "Approval and payment. The insurer reviews, may inspect, and issues additional payment for approved items. Approval and check timing are insurer-controlled and can add days that are not shop repair days. We keep you updated on which stage your claim is in."
      ],
      [
        "li",
        "Repair, scan, verify. Approved repairs are completed, post-repair scan performed, and outsourced ADAS calibration arranged and verified where required."
      ]
    ]
  },
  {
    "h": "What can delay a supplement",
    "items": [
      [
        "p",
        "Insurer inspection scheduling, prior-approval requirements, parts availability, and payment issuance. If an initial check is issued to you rather than the shop, deposit/endorsement timing also affects when funds are available. We track these separately from shop-controlled repair time and tell you honestly which wait you are in."
      ]
    ]
  }
];

export default function PageCollisionSupplements() {
  return (
    <>
      <SiteNav />
      <FaqSchema faqs={faqs} />
      <div className="page-hero">
        <div className="wrap" style={{ paddingBottom: 0 }}><Breadcrumbs trail={[{ label: "Collision Repair", href: "/collision" }, { label: "Why collision estimates grow: supplements explained" }]} /></div>
        <div className="wrap">
          <div className="kicker">Collision Repair</div>
          <h1>Why collision estimates grow: supplements explained</h1>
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
              <a className="btn" href="/book?lane=accident">Book Now</a>
              <a className="btn btn-ghost" href="tel:+18182817757">Call/text (818) 281-7757</a>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
