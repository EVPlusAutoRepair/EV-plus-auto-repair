import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import FaqSchema from "@/components/FaqSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  alternates: { canonical: "https://evplusautorepair.com/collision/total-loss" },
  title: "Tesla Total Loss After an Accident in California | EV+ Auto Repair",
  description: "What happens if your Tesla is declared a total loss: insurer decision, storage, release, rental and your rights, explained by EV+ Auto Repair in Sun Valley.",
};

const faqs = [
  {
    "q": "Who decides total loss?",
    "a": "The insurer."
  },
  {
    "q": "Can a total-loss decision change?",
    "a": "Yes, occasionally after supplement/review. Confirm before releasing the car to salvage."
  },
  {
    "q": "Do I owe storage?",
    "a": "It depends on claim, authorization and notices. Ask for an itemized statement."
  },
  {
    "q": "Can I keep the car?",
    "a": "Owner-retained salvage rules, title branding and insurer deductions vary; get terms from the insurer in writing before deciding."
  }
];
const sections: { h: string | null; items: [string, string][] }[] = [
  {
    "h": null,
    "items": [
      [
        "p",
        "A total-loss decision is made by the insurance company, based on repair cost versus vehicle value under your policy and California rules. It is not a decision the repair shop makes for the insurer, and a determination can occasionally change after further review \u2014 which is why documentation and communication matter before a vehicle is released."
      ]
    ]
  },
  {
    "h": "What happens at EV+",
    "items": [
      [
        "p",
        "We document damage with photos, estimate and teardown findings as authorized, and communicate with the insurer. If the insurer declares a total loss, we confirm in writing what fees are due, what the insurer is paying, and who is authorized to pick up the vehicle. Do not sign a release or hand over keys to a salvage pickup until the decision and payment are confirmed \u2014 if a total-loss decision is reversed, the car should not have left."
      ],
      [
        "p",
        "Storage, towing and related fees depend on the claim, authorization, notices given and applicable California Bureau of Automotive Repair rules. We itemize charges rather than presenting a single unexplained number."
      ]
    ]
  },
  {
    "h": "Rental and next steps",
    "items": [
      [
        "p",
        "Our sister company EV+ Auto Rentals LLC operates from the same address. Whether rental coverage continues after a total-loss offer depends on your policy; confirm the end date with your insurer in writing. Rental billing is separate from repair/storage billing."
      ],
      [
        "p",
        "If you disagree with a valuation, ask the insurer for the valuation report and comparable vehicles, and provide receipts for recent major work, options and condition. EV+ can provide repair documentation we created for your vehicle."
      ]
    ]
  }
];

export default function PageCollisionTotalLoss() {
  return (
    <>
      <SiteNav />
      <FaqSchema faqs={faqs} />
      <div className="page-hero">
        <div className="wrap" style={{ paddingBottom: 0 }}><Breadcrumbs trail={[{ label: "Collision Repair", href: "/collision" }, { label: "If your Tesla is declared a total loss" }]} /></div>
        <div className="wrap">
          <div className="kicker">Collision Repair</div>
          <h1>If your Tesla is declared a total loss</h1>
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
