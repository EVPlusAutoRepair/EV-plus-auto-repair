import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import FaqSchema from "@/components/FaqSchema";
import TrackedLink from "@/components/TrackedLink";

export const metadata: Metadata = {
  alternates: { canonical: "https://evplusautorepair.com/service" },
  title: "Tesla Service in Los Angeles | EV+ Auto Repair",
  description:
    "Tesla maintenance & repair in Los Angeles: inspections, drive-unit oil, suspension, 12V & HV batteries, diagnostics. Free estimates: (818) 281-7757.",
};

const services = [
  { t: "Maintenance & inspections", d: "Free inspections, scheduled maintenance, the stuff Tesla doesn't tell you about.", href: "/service/maintenance-inspections" },
  { t: "Suspension & steering", d: "Creaks, clunks, vibrations, control arms, bushings.", href: "/service/suspension-steering" },
  { t: "Control arm replacement", d: "Full arm only — never just the bushing. Price depends on year and model.", href: "/service/control-arm-replacement" },
  { t: "Cabin filters & radiator cleaning", d: "Airflow, cooling efficiency, the dirty jobs.", href: "/service/cabin-filters-radiator-cleaning" },
  { t: "Radiator & condenser cleaning", d: "Radiator cleaning $150 a year — Tesla charges $330–$350 for the same service.", href: "/service/radiator-condenser-cleaning" },
  { t: "Drive-unit / gearbox oil service", d: "Yes, your Tesla has oil. We service it.", href: "/service/drive-unit-oil-service" },
  { t: "Drive unit bushing replacement", d: "Kick or vibration under acceleration? Torn bushing—we replace it.", href: "/service/drive-unit-bushing-replacement" },
  { t: "Tire rotation", d: "Every 6,250 miles—EVs eat tires unevenly.", href: "/service/tire-rotation" },
  { t: "12V battery service", d: "Testing & replacement—the little battery that causes big problems.", href: "/service/12v-battery-replacement" },
  { t: "16V lithium battery service", d: "For newer Teslas with the 16V low-voltage battery.", href: "/service/16v-battery-service" },
  { t: "Diagnostics", d: 'Warning lights, error messages, "something feels off."', href: "/service/diagnostics" },
  { t: "HV battery replacement", d: "Failed pack? We replace it with a low-mileage used battery.", href: "/service/hv-battery-service" },
];

const faqs = [
  { q: "Do Teslas need maintenance?", a: "Yes—just not the same maintenance as gas cars. Cabin filters, 12V battery, drive-unit oil, suspension wear, cooling system cleaning." },
  { q: "How often should I service my Tesla?", a: "Depends on mileage and model; book a free inspection and we'll tell you honestly." },
  { q: "Do you work on gas vehicles?", a: "Our service work is Tesla-only. (We do collision/body repair on gas vehicles—see Tesla Collision Repair.)" },
];

export default function ServiceCenter() {
  return (
    <>
      <SiteNav />
      <FaqSchema faqs={faqs} />
      <div className="page-hero">
        <div className="wrap">
          <div className="kicker">Tesla Service</div>
          <h1>Tesla Service—Los Angeles</h1>
          <p className="lede">Your Tesla doesn&rsquo;t need a general mechanic&mdash;it needs people who work on Teslas all day, every day. Our independent shop handles everything your Tesla needs: maintenance, repairs, batteries, and diagnostics. Tesla vehicles only.</p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="svc-grid">
            {services.map((s) => (
              <TrackedLink className="svc" href={s.href} page="service" card={s.t} key={s.t}>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <span className="more">Learn more →</span>
              </TrackedLink>
            ))}
          </div>

          <div style={{ marginTop: 72 }}>
            <div className="kicker">Why service with us</div>
            <h2>Done right, the first time.</h2>
            <ul className="ticks" style={{ maxWidth: 560 }}>
              <li><b>Tesla specialists</b>—not a general shop</li>
              <li><b>Free inspections</b> &amp; estimates</li>
              <li><b>6-12 months labor warranty</b></li>
              <li><b>Photo updates</b> during every repair</li>
              <li><b>On-site Tesla rentals</b> if the job takes days</li>
            </ul>
          </div>

          <div className="faq">
            {faqs.map((f) => (
              <div className="faq-item" key={f.q}>
                <h4>{f.q}</h4>
                <p>{f.a}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 56 }}>
            <div className="kicker">Local service pages</div>
            <h2>Tesla service, by neighborhood.</h2>
            <p className="lede">
              <a href="/tesla-suspension-repair-los-angeles" style={{ color: "var(--acc)" }}>Tesla Suspension Repair in Los Angeles</a>
              {" · "}
              <a href="/tesla-12v-battery-replacement-burbank" style={{ color: "var(--acc)" }}>Tesla 12V Battery Replacement in Burbank</a>
            </p>
          </div>

          <div className="cta-band">
            <h2>Not sure what your Tesla needs? Start with a free inspection.</h2>
            <div className="hero-ctas">
              <a className="btn" href="/book?lane=service&service=inspection">Book free inspection</a>
              <a className="btn btn-ghost" href="tel:+18182817757">Call/text (818) 281-7757</a>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
