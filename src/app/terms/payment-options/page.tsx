import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import FaqSchema from "@/components/FaqSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  alternates: { canonical: "https://evplusautorepair.com/terms/payment-options" },
  title: "Tesla Repair Payment Options in Los Angeles | EV+ Auto Repair",
  description: "How payment works at EV+ Auto Repair in Sun Valley: Zelle, credit card, Apple Pay, Google Pay, insurance payments and deductibles explained before work begins. Third-party payment plans through Klarna, Afterpay, Affirm and Sunbit; ask us about other payment methods.",
};

const faqs = [
  {
    "q": "Do you offer financing or payment plans?",
    "a": "EV+ does not offer in-house financing. Third-party payment plans are available through Klarna, Afterpay, Affirm and Sunbit, subject to provider eligibility and terms. Ask us about other payment methods. We explain the full estimate, insurance portion and your portion before you authorize work."
  },
  {
    "q": "When is my deductible due?",
    "a": "Normally at Client Pickup, unless a deposit was agreed before parts ordering or scheduling."
  },
  {
    "q": "What if insurance has not paid yet?",
    "a": "We track approvals and payments with the insurer and keep you updated. Scheduling and release can depend on approved amounts and payment received; we will explain your specific claim status."
  },
  {
    "q": "Can I pay by card for a deductible?",
    "a": "Yes. We accept Zelle, credit card, Apple Pay and Google Pay. No checks."
  }
];
const sections: { h: string | null; items: [string, string][] }[] = [
  {
    "h": null,
    "items": [
      [
        "p",
        "No surprises at pickup. Before repair work begins, you receive a written estimate and we explain what insurance is expected to pay, what your deductible or out-of-pocket portion is, and when each payment is due."
      ],
      [
        "p",
        "EV+ Auto Repair does not offer in-house financing. Payment plans are available through third-party providers: Klarna, Afterpay, Affirm and Sunbit. The provider decides eligibility and terms. If there is another payment method you want to use, ask us. If a repair is larger than expected, talk to us before authorizing it \u2014 we will explain the estimate, the insurance portion, and your portion in plain language so you can decide with the full number in front of you."
      ]
    ]
  },
  {
    "h": "Ways to pay at the shop",
    "items": [
      [
        "li",
        "Zelle"
      ],
      [
        "li",
        "Credit card"
      ],
      [
        "li",
        "Apple Pay"
      ],
      [
        "li",
        "Google Pay"
      ],
      [
        "p",
        "No checks for client payments."
      ]
    ]
  },
  {
    "h": "Payment plans",
    "items": [
      [
        "p",
        "Klarna, Afterpay, Affirm and Sunbit payment plans are available through those providers, subject to their eligibility and terms. EV+ does not set provider terms and does not offer in-house financing. Want a different payment method? Ask us and we will tell you if we can accept it."
      ]
    ]
  },
  {
    "h": "Insurance repairs: who pays what",
    "items": [
      [
        "p",
        "On an insurance claim there are usually two payments: the insurer's payment for the approved repair, and your deductible, which is your portion under your policy. Supplements for hidden damage found after teardown are submitted to the insurer for approval; if a supplement is approved, the insurer issues additional payment for that portion. If any part of a repair is not covered by insurance, we explain that amount before that work proceeds."
      ],
      [
        "p",
        "Checks are sometimes issued to the vehicle owner, sometimes to the shop, and sometimes jointly. If a check arrives in your name for repair work, bring it in or talk to us about endorsing/depositing it so repair payment is applied correctly. Work scheduling can depend on insurer approval and payment actually being received \u2014 we will tell you where your claim stands instead of leaving you guessing."
      ]
    ]
  },
  {
    "h": "Out-of-pocket service and repairs",
    "items": [
      [
        "p",
        "For service work you approve from a written estimate. A deposit may be required before parts are ordered or work is scheduled on larger jobs; the balance is due at Client Pickup unless we agree otherwise in writing before work begins."
      ]
    ]
  },
  {
    "h": "Deductibles",
    "items": [
      [
        "p",
        "Your deductible is set by your insurance policy, not by EV+. It is normally due when you pick up your vehicle, or earlier if we agree on a deposit. See how deductibles work for the full explanation."
      ]
    ]
  },
  {
    "h": "Rentals are separate",
    "items": [
      [
        "p",
        "Our sister company EV+ Auto Rentals LLC operates from the same address. Rental charges, deposits, charging and tolls are billed by the rentals company separately from repair charges, even when the rental is connected to your repair visit."
      ]
    ]
  }
];

export default function PageTermsPaymentOptions() {
  return (
    <>
      <SiteNav />
      <FaqSchema faqs={faqs} />
      <div className="page-hero">
        <div className="wrap" style={{ paddingBottom: 0 }}><Breadcrumbs trail={[{ label: "Terms", href: "/terms" }, { label: "Payment options at EV+ Auto Repair" }]} /></div>
        <div className="wrap">
          <div className="kicker">Terms</div>
          <h1>Payment options at EV+ Auto Repair</h1>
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
