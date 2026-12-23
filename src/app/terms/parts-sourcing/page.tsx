import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import FaqSchema from "@/components/FaqSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  alternates: { canonical: "https://evplusautorepair.com/terms/parts-sourcing" },
  title: "Tesla Parts: In Stock, EPC & Other Channels | EV+ Auto Repair",
  description: "EV+ Auto Repair is independent and certified through BAR, the California Department of Consumer Affairs, Bureau of Automotive Repair, and not Tesla-certified. Parts may be in stock, ordered through Tesla's EPC catalog, or sourced through other channels, including used materials where appropriate. What that means for your repair in Los Angeles.",
};

const faqs = [
  {
    "q": "Are you approved by Tesla?",
    "a": "No \u2014 we are independent and certified through BAR, the California Department of Consumer Affairs, Bureau of Automotive Repair, not Tesla-certified, not affiliated/endorsed/sponsored. Parts may be in stock, ordered through Tesla's EPC catalog, or sourced through other channels, including used materials where appropriate."
  },
  {
    "q": "Will my car get genuine Tesla parts?",
    "a": "Your estimate shows part types. Parts may be in stock, ordered through EPC, or sourced through other channels, including used materials where appropriate; ask us to walk through it."
  },
  {
    "q": "Does genuine parts mean Tesla warranties the repair?",
    "a": "No. EV+ labor carries our 12-month labor warranty; parts carry any applicable manufacturer/supplier warranty."
  },
  {
    "q": "Can insurance require other parts?",
    "a": "Policy terms vary. We document safety/fit concerns and explain options."
  }
];
const sections: { h: string | null; items: [string, string][] }[] = [
  {
    "h": null,
    "items": [
      [
        "p",
        "EV+ Auto Repair is independent and certified through BAR, the California Department of Consumer Affairs, Bureau of Automotive Repair \u2014 and not Tesla-certified and is not affiliated with, approved by, endorsed by, or sponsored by Tesla, Inc. We say that plainly because honesty about certification matters."
      ],
      [
        "p",
        "One channel we use is Tesla's Electronic Parts Catalog (EPC), where we can order genuine Tesla parts by VIN and model. EPC is only one channel: some parts are already in stock at the shop, and others are sourced through other channels. Your estimate shows the part type for your repair \u2014 ask us to walk through it."
      ]
    ]
  },
  {
    "h": "Why genuine parts matter on a Tesla",
    "items": [
      [
        "p",
        "Panels, brackets, sensors, cameras, suspension components and hardware are designed to work as a system. Correct part numbers by VIN, correct single-use hardware, and correct sensor/camera mounting affect fit, scan results and calibration. After collision repair we scan the vehicle, and ADAS camera calibration is outsourced to a specialist \u2014 we arrange it as part of the repair and verify the result."
      ]
    ]
  },
  {
    "h": "Insurance and parts choice",
    "items": [
      [
        "p",
        "Insurers may estimate aftermarket, recycled or alternative parts depending on policy and California rules. If a parts choice affects safety systems, fit or calibration, we document it on the estimate/supplement and explain your options. Ask us to show you what part type is on your estimate before authorizing repair."
      ]
    ]
  },
  {
    "h": "Service parts too",
    "items": [
      [
        "p",
        "The same honesty applies to service: Tesla-only service and maintenance, written estimate first, 12-month labor warranty, parts covered only by any applicable manufacturer/supplier warranty. No glass work. No pre-purchase or warranty inspections."
      ],
      [
        "p",
        "EV+ Auto Repair is independent and certified through BAR, the California Department of Consumer Affairs, Bureau of Automotive Repair."
      ]
    ]
  }
];

export default function PageTermsPartsSourcing() {
  return (
    <>
      <SiteNav />
      <FaqSchema faqs={faqs} />
      <div className="page-hero">
        <div className="wrap" style={{ paddingBottom: 0 }}><Breadcrumbs trail={[{ label: "Terms", href: "/terms" }, { label: "Genuine Tesla parts, without the certified-shop confusion" }]} /></div>
        <div className="wrap">
          <div className="kicker">Terms</div>
          <h1>Genuine Tesla parts, without the certified-shop confusion</h1>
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
