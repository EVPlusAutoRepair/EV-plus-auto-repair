import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import FaqSchema from "@/components/FaqSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  alternates: { canonical: "https://evplusautorepair.com/collision/deductible" },
  title: "Tesla Collision Deductible Explained | Who Pays & When | EV+ Auto Repair",
  description: "How collision deductibles work in California, when yours is due at EV+ Auto Repair, and how insurance payments, supplements and rentals stay separate.",
};

const faqs = [
  {
    "q": "Can the shop waive my deductible?",
    "a": "No. It is your policy obligation."
  },
  {
    "q": "What if the other driver was at fault?",
    "a": "Their insurer may pay without your deductible, or your insurer may pursue recovery. Fault and coverage are insurer determinations; get the claim decision in writing."
  },
  {
    "q": "When do I pay?",
    "a": "Normally at Client Pickup, unless a deposit was agreed."
  },
  {
    "q": "Do you offer payment plans for deductibles?",
    "a": "Third-party plans through Klarna, Afterpay, Affirm and Sunbit may be available, subject to provider eligibility and terms. EV+ does not offer in-house financing."
  }
];
const sections: { h: string | null; items: [string, string][] }[] = [
  {
    "h": null,
    "items": [
      [
        "p",
        "Your deductible is the portion of a covered claim you agreed to pay under your insurance policy. The insurer pays the approved repair amount above your deductible, subject to policy terms. EV+ does not set your deductible and cannot waive it for you."
      ],
      [
        "p",
        "Example in plain terms: if an approved repair is more than your deductible, insurance pays the approved amount minus your deductible, and you pay the deductible portion. If approved damage is less than your deductible, insurance may pay nothing on that estimate and the repair is out of pocket \u2014 we explain that before work beyond teardown proceeds."
      ]
    ]
  },
  {
    "h": "When is it due?",
    "items": [
      [
        "p",
        "Normally at Client Pickup. A deposit may be agreed earlier, for example before parts are ordered. We accept Zelle, credit card, Apple Pay and Google Pay. No checks. Payment plans are available through Klarna, Afterpay, Affirm and Sunbit (provider eligibility/terms apply); EV+ does not offer in-house financing. Ask about other payment methods."
      ]
    ]
  },
  {
    "h": "Supplements and deductibles",
    "items": [
      [
        "p",
        "A supplement for hidden damage does not usually create a second deductible for the same claim. Approved supplement amounts are handled under the same claim, subject to policy terms. If part of the work is not covered, we explain that amount separately before it proceeds."
      ]
    ]
  },
  {
    "h": "Checks issued to you",
    "items": [
      [
        "p",
        "Insurers sometimes issue payment to the vehicle owner, sometimes to the shop, sometimes jointly. If you receive a repair check, do not spend it as a windfall \u2014 it is repair money for the claim. Bring it in or talk to us about endorsement/deposit so it is applied correctly and your balance is accurate."
      ]
    ]
  },
  {
    "h": "Rental reimbursement is separate",
    "items": [
      [
        "p",
        "Our sister company EV+ Auto Rentals LLC operates from the same address. Rental charges and any insurer rental reimbursement are separate from your repair deductible. If reimbursement is paid to you, it is your money to apply to the rental bill; it does not reduce the repair deductible unless the insurer states otherwise in writing."
      ]
    ]
  }
];

export default function PageCollisionDeductible() {
  return (
    <>
      <SiteNav />
      <FaqSchema faqs={faqs} />
      <div className="page-hero">
        <div className="wrap" style={{ paddingBottom: 0 }}><Breadcrumbs trail={[{ label: "Collision Repair", href: "/collision" }, { label: "Your collision deductible, explained" }]} /></div>
        <div className="wrap">
          <div className="kicker">Collision Repair</div>
          <h1>Your collision deductible, explained</h1>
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
