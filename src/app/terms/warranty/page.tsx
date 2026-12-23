import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import FaqSchema from "@/components/FaqSchema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  alternates: { canonical: "https://evplusautorepair.com/terms/warranty" },
  title: "12-Month Labor Warranty | Tesla Service & Collision in Los Angeles | EV+ Auto Repair",
  description: "EV+ Auto Repair warrants its labor for 12 months from Client Pickup against defects in workmanship. What is covered, what is not, and how to make a claim.",
};

const faqs = [
  {
    "q": "How long is the warranty?",
    "a": "12 months on our labor, from Client Pickup."
  },
  {
    "q": "Are parts covered?",
    "a": "Only under any applicable manufacturer/supplier parts warranty."
  },
  {
    "q": "What if another shop already worked on it?",
    "a": "Contact us first where possible; repairs by others can affect coverage for the related issue."
  },
  {
    "q": "Do you offer warranty inspections?",
    "a": "No. We do not offer pre-purchase or warranty inspections. If you are an EV+ client with a concern about work we performed, contact us and we will inspect that concern."
  }
];
const sections: { h: string | null; items: [string, string][] }[] = [
  {
    "h": null,
    "items": [
      [
        "p",
        "EV+ Auto Repair warrants the labor we performed on your vehicle for 12 months from the date of Client Pickup. If a problem occurs during that period because of a defect in our workmanship, contact us promptly and bring the vehicle back for inspection. If we confirm the problem was caused by our labor, we will correct the workmanship at no charge for the covered labor."
      ]
    ]
  },
  {
    "h": "What is covered",
    "items": [
      [
        "p",
        "Labor performed by EV+ Auto Repair, when the issue is a defect in our workmanship. That applies to service and collision labor we performed and documented on your invoice/repair order."
      ]
    ]
  },
  {
    "h": "What is not covered",
    "items": [
      [
        "p",
        "Parts are covered, if at all, by the applicable parts manufacturer or supplier warranty \u2014 not by this labor warranty. This warranty does not cover damage or failure caused by a later accident or impact, misuse, neglect, modifications or repairs performed by others, normal wear, pre-existing conditions, or parts/materials not supplied or installed by EV+. Glass work is not performed by EV+ Auto Repair and is not covered."
      ],
      [
        "p",
        "Camera calibration after collision repair is outsourced to a specialist; we arrange it as part of the repair and verify the result."
      ]
    ]
  },
  {
    "h": "How to make a claim",
    "items": [
      [
        "p",
        "Call or text (818) 281-7757 or email info@evplusautorepair.com with your invoice/repair order number. Please give EV+ a reasonable opportunity to inspect and correct any covered workmanship issue before having corrective work performed elsewhere, except in an emergency affecting safety."
      ],
      [
        "p",
        "EV+ Auto Repair is independent and certified through BAR, the California Department of Consumer Affairs, Bureau of Automotive Repair, not Tesla-certified, and not affiliated with, approved by, endorsed by, or sponsored by Tesla, Inc. Parts may already be in stock, be ordered through Tesla's Electronic Parts Catalog (EPC), or be sourced through other channels; your estimate shows the part type."
      ]
    ]
  }
];

export default function PageTermsWarranty() {
  return (
    <>
      <SiteNav />
      <FaqSchema faqs={faqs} />
      <div className="page-hero">
        <div className="wrap" style={{ paddingBottom: 0 }}><Breadcrumbs trail={[{ label: "Terms", href: "/terms" }, { label: "Our 12-month labor warranty" }]} /></div>
        <div className="wrap">
          <div className="kicker">Terms</div>
          <h1>Our 12-month labor warranty</h1>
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
