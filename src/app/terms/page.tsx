import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  alternates: { canonical: "https://evplusautorepair.com/terms" },
  title: "Terms | EV+ Auto Repair",
  description: "EV+ Auto Repair terms: 12-month labor warranty, payment options, and parts sourcing. Independent and certified through BAR, California Department of Consumer Affairs, Bureau of Automotive Repair.",
};

export default function Terms() {
  return (
    <>
      <SiteNav />
      <div className="page-hero">
        <div className="wrap" style={{ paddingBottom: 0 }}><Breadcrumbs trail={[{ label: "Terms" }]} /></div>
        <div className="wrap">
          <div className="kicker">Terms</div>
          <h1>Terms at EV+ Auto Repair</h1>
          <p className="lede">EV+ Auto Repair is independent and certified through BAR, the California Department of Consumer Affairs, Bureau of Automotive Repair, and not Tesla-certified.</p>
        </div>
      </div>
      <section>
        <div className="wrap">
          <h2><a href="/terms/warranty" style={{ color: "var(--acc)" }}>12-Month Labor Warranty</a></h2>
          <p className="lede">What our labor warranty covers, what it does not, and how to make a claim.</p>
          <h2 style={{ marginTop: 40 }}><a href="/terms/payment-options" style={{ color: "var(--acc)" }}>Payment Options</a></h2>
          <p className="lede">Zelle, credit card, Apple Pay and Google Pay. No checks. Third-party payment plans through Klarna, Afterpay, Affirm and Sunbit; ask us about other payment methods. No in-house financing.</p>
          <h2 style={{ marginTop: 40 }}><a href="/terms/parts-sourcing" style={{ color: "var(--acc)" }}>Parts Sourcing</a></h2>
          <p className="lede">Parts may be in stock, ordered through Tesla&apos;s EPC catalog, or sourced through other channels, including used materials where appropriate. Your estimate shows the part type.</p>
          <div className="cta-band">
            <h2>Questions about our terms?</h2>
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
