import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import FaqSchema from "@/components/FaqSchema";
import TrackedLink from "@/components/TrackedLink";
import { PAUL_BEFORE } from "@/app/img/review-paul-before";
import { PAUL_AFTER } from "@/app/img/review-paul-after";
import { BRENDA_BEFORE } from "@/app/img/review-brenda-before";
import { BRENDA_AFTER } from "@/app/img/review-brenda-after";
import { TANNER_DAMAGE_1 } from "@/app/img/review-tanner-damage-1";
import { TANNER_DAMAGE_2 } from "@/app/img/review-tanner-damage-2";
import { TANNER_THUMBS_UP } from "@/app/img/review-tanner-thumbs-up";

export const metadata: Metadata = {
  title: "Tesla Body Repair & Collision in Los Angeles | EV+ Auto Repair",
  description:
    "Tesla body shop in Los Angeles: EV collision & body repair, structural repair, paint matching, ADAS calibration, insurance handled. Free estimates: (818) 281-7757.",
  alternates: { canonical: "https://evplusautorepair.com/collision" },
};

const services = [
  { t: "Collision repair", d: "Bumpers, panels, frames. Tesla structural repair done right.", href: "/collision/collision-repair" },
  { t: "Paint & refinishing", d: "Factory paint matching, blending, refinishing.", href: "/collision/paint-refinishing" },
  { t: "ADAS / camera calibration", d: "Cameras, sensors, and autopilot systems recalibrated after repair.", href: "/collision/adas-calibration" },
  { t: "Insurance claims—we handle it", d: "We work directly with your insurer and adjuster, supplements included.", href: "/collision/insurance-claims" },
  { t: "Before & after gallery", d: "Real Tesla repairs, real results.", href: "/collision/before-after-gallery" },
  { t: "Gas vehicle collision repair", d: "We also do body/collision repair on gas vehicles. (Service & maintenance: Tesla only.)", href: "/collision/gas-vehicle-collision" },
];

const steps = [
  { n: "01", t: "Call or send photos", d: "Call/text (818) 281-7757—or send a photo estimate online." },
  { n: "02", t: "Free estimate", d: "Free estimate at the shop." },
  { n: "03", t: "We handle insurance", d: "We handle the insurance claim and approvals." },
  { n: "04", t: "Drive a Tesla rental", d: "Ask about an on-site Tesla rental while we repair (subject to availability)." },
  { n: "05", t: "Pickup", d: "Photo updates throughout; pickup backed by our 12 months labor warranty." },
];

const faqs = [
  { q: "Will my Tesla look the same after repair?", a: "Yes—factory paint matching and proper panel fitment. That's the whole job." },
  { q: "Do you work with my insurance?", a: "Yes—we handle the claim, the adjuster, and supplements directly." },
  { q: "How long will the repair take?", a: "Depends on parts and damage; we give you a real timeline at estimate and photo updates throughout." },
  { q: "Do you repair gas vehicles?", a: "For collision/body repair, yes. For service and maintenance, we're Tesla-only." },
  { q: "What do I pay—what does insurance pay?", a: "You pay your deductible to us. Your insurance pays the rest of the approved repair. If you don't know your deductible, check your policy or ask us—we'll go through it with you at the estimate." },
  { q: "What if my car is totaled?", a: "If the insurer declares your car a total loss, there's no repair to do—the insurer pays you the car's value instead. We'll tell you straight if the estimate is heading that way, so you're not waiting on a repair that isn't going to happen. And if it's close, we go through the numbers with you before anything is decided." },
  { q: "Can I still drive it?", a: "If the car drives straight, the lights work, the tires are fine, and nothing is leaking or hanging off—usually yes, but get it looked at soon. Hidden damage is the norm in a collision, and a car that looks drivable can still have structural or sensor damage underneath. If you're not sure, send us photos or call—we'll tell you whether it's safe to drive in or needs a tow." },
  { q: "What if the other driver was at fault?", a: "We work with the other driver's insurance too. Bring the claim number and the other driver's information, and we handle the claim from there—same as if it were your own policy. If you'd rather go through your own insurance and let them sort it out with the other side, that works too." },
  { q: "Do I have to use the shop my insurance recommends?", a: "No. By law, the shop choice is yours. We work with all major insurers and handle the claim directly either way." },
  { q: "Can I get a rental while mine is being repaired?", a: "Yes—on-site Tesla rentals through EV+ Auto Rentals LLC, our sister company at the same address. Drop your car off, pick up the rental, same trip. Subject to availability, so ask at the estimate." },
];

const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=9755+Glenoaks+Blvd%2C+Sun+Valley%2C+CA+91352";

type ReviewPhoto = { src: string; alt: string; label?: string };
type Review = { name: string; loc: string; date: string; quote: string; source: string; href: string; photos: ReviewPhoto[] };

// Reviews Tracey picked Nov 30, 2026 — 7 Yelp + 4 Google, all 5 stars.
// Quotes are short excerpts of the customer's own words as posted; full text at the link.
// Photos are the ones customers posted with their review (Paul 2, Brenda 2, Tanner 3).
const reviews: Review[] = [
  {
    name: "Paul M.", loc: "Los Angeles, CA", date: "Nov 5, 2026",
    quote: "I came across this Tesla repair service on Instagram. It is a small family operation but with friendly, attentive, helpful and professional members. The location may be a bit far but worth the drive especially because they can provide rental cars if needed.",
    source: "Yelp", href: "https://www.yelp.com/biz/ev-auto-repair-san-fernando-valley-3?hrid=nKVjdlgI4P3W9vbBzUEHfA&utm_campaign=www_review_share_popup&utm_medium=copy_link&utm_source=(direct)",
    photos: [
      { src: PAUL_BEFORE, alt: "Grey Tesla Model S before repair — scuffed rear bumper and quarter panel", label: "Before" },
      { src: PAUL_AFTER, alt: "Grey Tesla Model S after body repair and paint — clean repaired rear in front of the EV+ shop", label: "After" },
    ],
  },
  {
    name: "Brenda P.", loc: "Redondo Beach, CA", date: "Oct 29, 2026",
    quote: "EV auto repair did a wonderful job in fixing my tesla door and at a reasonable price. My car looks new again, I highly recommend EV Auto repair.",
    source: "Yelp", href: "https://www.yelp.com/biz/ev-auto-repair-san-fernando-valley-3?hrid=WwiQA3x0aAMCnqElXaiXcA&utm_campaign=www_review_share_popup&utm_medium=copy_link&utm_source=(direct)",
    photos: [
      { src: BRENDA_BEFORE, alt: "White Tesla Model Y before repair — large dent in the front passenger door", label: "Before" },
      { src: BRENDA_AFTER, alt: "White Tesla Model Y after repair — smooth repaired passenger door", label: "After" },
    ],
  },
  {
    name: "Tanner D.", loc: "San Diego, CA", date: "Sep 30, 2026",
    quote: "Well, the inevitable happened when my grandfather accidentally got his rear bumper scratched up on his brand new car. I messaged Tracy and her immediate response was to bring it in within a week.",
    source: "Yelp", href: "https://www.yelp.com/biz/ev-auto-repair-san-fernando-valley-3?hrid=YQsYLJHcDU3FC4MLVjqAEQ&utm_campaign=www_review_share_popup&utm_medium=copy_link&utm_source=(direct)",
    photos: [
      { src: TANNER_DAMAGE_1, alt: "Close-up of the grey Tesla Model Y rear quarter panel with a long thin scratch" },
      { src: TANNER_DAMAGE_2, alt: "Close-up of the grey Tesla Model Y rear bumper corner with black scuff marks" },
      { src: TANNER_THUMBS_UP, alt: "Tanner giving two thumbs up beside the grey Model Y in front of the EV+ shop" },
    ],
  },
  {
    name: "Preni A.", loc: "Glendale, CA", date: "Aug 25, 2026",
    quote: "Amazing service!!! EV+ Auto Repair shop is my first choice whenever my Tesla needs any repairs. I recently brought my car in for accident damage, and they did an incredible job, my Tesla looks brand new again!",
    source: "Yelp", href: "https://www.yelp.com/biz/ev-auto-repair-san-fernando-valley-3?hrid=Blcp7BQJN7Se4paYQ0xmog&utm_campaign=www_review_share_popup&utm_medium=copy_link&utm_source=(direct)",
    photos: [],
  },
  {
    name: "fabiola Y.", loc: "Downtown, Los Angeles, CA", date: "Sep 15, 2026",
    quote: "I took my car in for a minor repair front bumper left side and left side panel by the door and fixed it like brand new like the dealer thanks to them especially Tracey, I knew my car was in good hands.",
    source: "Yelp", href: "https://www.yelp.com/biz/ev-auto-repair-san-fernando-valley-3?hrid=-tNZ_iMRa6tbJL5A_bPjgw&utm_campaign=www_review_share_popup&utm_medium=copy_link&utm_source=(direct)",
    photos: [],
  },
  {
    name: "Chesca N.", loc: "Glendale, Los Angeles, CA", date: "Mar 28, 2026",
    quote: "So grateful that we found this place for our Tesla body repair. They did a perfect job and our car looks as good as new! I also very much appreciated that they gave me updates often about my car.",
    source: "Yelp", href: "https://www.yelp.com/biz/ev-auto-repair-san-fernando-valley-3?hrid=_JVqOiq1DKDue7uRlbSO7g&utm_campaign=www_review_share_popup&utm_medium=copy_link&utm_source=(direct)",
    photos: [],
  },
  {
    name: "Bryan B.", loc: "Santa Clarita, CA", date: "May 7, 2026",
    quote: "When I called, I spoke to Tracy and she was amazing and really professional. She made me feel comfortable to take my car in the same day. Not only that, a rental car was ready for us to take home.",
    source: "Yelp", href: "https://www.yelp.com/biz/ev-auto-repair-san-fernando-valley-3?hrid=deqyXKQtIi0iB6spu7NNSQ&utm_campaign=www_review_share_popup&utm_medium=copy_link&utm_source=(direct)",
    photos: [],
  },
  {
    name: "Oliva Success", loc: "", date: "October 2026",
    quote: "Tracey & Chris were very welcoming! I brought in my 22 Y and they took care of her like family! I feel like I have a new tesla!",
    source: "Google", href: MAPS_URL,
    photos: [],
  },
  {
    name: "Elena Kuznetsova", loc: "", date: "June 2026",
    quote: "I am very pleased with the work done by this body shop. The repairs were completed with great quality and in a timely manner.",
    source: "Google", href: MAPS_URL,
    photos: [],
  },
  {
    name: "Vinayak Sharma", loc: "", date: "April 2026",
    quote: "Tracey was exceptional from start to finish—she made scheduling the appointment effortless and kept me informed throughout the entire process, providing accurate updates on the progress of the work.",
    source: "Google", href: MAPS_URL,
    photos: [],
  },
  {
    name: "Vahid Rezaei", loc: "", date: "May 13, 2025",
    quote: "I recently brought my Tesla in for repairs after an accident, and I'm extremely satisfied with the experience. Hovik and his team handled everything with care and professionalism.",
    source: "Google", href: MAPS_URL,
    photos: [],
  },
];

export default function CollisionCenter() {
  return (
    <>
      <SiteNav />
      <FaqSchema faqs={faqs} />
      <div className="page-hero">
        <div className="wrap">
          <div className="kicker">Tesla Collision Repair</div>
          <h1>Tesla Collision Repair—Los Angeles</h1>
          <p className="lede">An accident is stressful enough. Our collision repair team brings your Tesla back to factory condition—bodywork, paint, calibration—while we handle the insurance claim and keep you driving with an on-site Tesla rental (subject to availability). We also perform body repair on other EVs and gas vehicles—service and maintenance stays Tesla-only.</p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="svc-grid">
            {services.map((s) => (
              <TrackedLink className="svc" href={s.href} page="collision" card={s.t} key={s.t}>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <span className="more">Learn more →</span>
              </TrackedLink>
            ))}
          </div>

          <div style={{ marginTop: 72 }}>
            <div className="kicker">What we fix</div>
            <h2>Every part of the repair, done right.</h2>
            <h3 style={{ fontSize: 20, margin: "28px 0 8px" }}>Bumper repair &amp; replacement</h3>
            <p className="lede">Front and rear bumpers take the hit most often—parking lots, rear-end taps, low-speed front-end collisions. A bumper that looks &ldquo;just scuffed&rdquo; can hide a cracked bracket, a broken sensor mount, or a parking sensor that stopped working. We take the bumper off, check what&rsquo;s behind it, and tell you straight whether it can be repaired or needs to be replaced. Sensors and cameras in the bumper get checked and recalibrated as part of the repair, not as an afterthought.</p>
            <h3 style={{ fontSize: 20, margin: "28px 0 8px" }}>Door repair &amp; replacement</h3>
            <p className="lede">Doors get dented, creased, and bent at the hinges. We repair doors when the metal can be brought back properly, and replace them when it can&rsquo;t—a door that doesn&rsquo;t close right or seal right isn&rsquo;t a repair, it&rsquo;s a problem you&rsquo;ll live with every day. Handles, window regulators, and wiring inside the door get checked while it&rsquo;s apart, so nothing gets missed.</p>
            <h3 style={{ fontSize: 20, margin: "28px 0 8px" }}>Quarter panel repair</h3>
            <p className="lede">Rear quarter panels are where a side impact or a bad scrape turns into real work. The panel is welded to the body, so this is cut, fit, and refinish work—not a bolt-on part. We match the panel gaps to factory spec and blend the paint into the neighboring panels so the repair disappears.</p>
            <h3 style={{ fontSize: 20, margin: "28px 0 8px" }}>Structural repair</h3>
            <p className="lede">If the impact reached the frame or the structure underneath, that&rsquo;s the part that matters most—and the part you can&rsquo;t see. We measure the structure against factory spec and bring it back before any panels go on. On a Tesla, that also means protecting the high-voltage system and the battery pack during the repair. A car that looks straight but measures wrong will never drive right, and we don&rsquo;t send those out.</p>
            <h3 style={{ fontSize: 20, margin: "28px 0 8px" }}>Paint &amp; refinishing</h3>
            <p className="lede">Factory paint matching, blended into the panels next to the repair so there&rsquo;s no line, no shade difference, no &ldquo;you can tell if you look close.&rdquo; Paint work is done in our own booth, and the finish is checked in daylight before the car goes back to you—not just under shop lights.</p>
          </div>

          <div style={{ marginTop: 72 }}>
            <div className="kicker">By model</div>
            <h2>Every Tesla, every model.</h2>
            <h3 style={{ fontSize: 20, margin: "28px 0 8px" }}>Model 3</h3>
            <p className="lede">The Model 3 is the Tesla we see most after an accident—front-end hits, rear-end hits, door dings, and parking-lot damage. Front bumpers, hoods, fenders, and quarter panels are the usual work. The car is a mix of steel and aluminum, so the repair method depends on the panel—we don&rsquo;t treat them all the same.</p>
            <h3 style={{ fontSize: 20, margin: "28px 0 8px" }}>Model Y</h3>
            <p className="lede">The Model Y is the most common Tesla in our shop. Rear-end collisions are the big one—liftgate, rear bumper, and rear quarter panels—along with front-end damage and door work. Because so many Model Ys are daily drivers and family cars, most of these jobs are insurance claims, and we handle the claim and the supplements directly so the repair doesn&rsquo;t stall waiting on paperwork.</p>
            <h3 style={{ fontSize: 20, margin: "28px 0 8px" }}>Model S</h3>
            <p className="lede">The Model S is an aluminum-intensive car, and that changes how panels are repaired—aluminum doesn&rsquo;t behave like steel, and it needs the right equipment and the right hands. Older Model S cars can also mean longer waits on parts, and we tell you that up front at the estimate instead of finding out halfway through the job.</p>
            <h3 style={{ fontSize: 20, margin: "28px 0 8px" }}>Model X</h3>
            <p className="lede">The Model X brings its own work: the falcon wing doors. Door damage on a Model X isn&rsquo;t a standard door job—the doors, their sensors, and their alignment all have to be right or they won&rsquo;t open and close the way they should. We check the full door system, not just the panel that got hit.</p>
          </div>

          <div style={{ marginTop: 72 }}>
            <div className="kicker">Genuine Tesla parts</div>
            <h2>The right part, made for your exact Tesla.</h2>
            <p className="lede">We order genuine Tesla parts through Tesla&rsquo;s EPC catalog—the same parts catalog Tesla uses. That&rsquo;s how your car gets the right bumper, the right panel, the right bracket, made for your exact year and model—not an aftermarket part that almost fits.</p>
            <p className="lede" style={{ marginTop: 16 }}>If a part is on backorder, we tell you at the estimate. We don&rsquo;t start a repair and then discover the part is three weeks out.</p>
          </div>

          <div style={{ marginTop: 72 }}>
            <div className="kicker">ADAS &amp; camera calibration</div>
            <h2>Calibrated, verified, and confirmed working.</h2>
            <p className="lede">Your Tesla sees the world through cameras and sensors. After a bumper repair, front-end work, or any bodywork near a sensor, those cameras need recalibration—otherwise Autopilot, lane assist, and the safety systems don&rsquo;t work the way they should. Some shops skip this step. We don&rsquo;t.</p>
            <p className="lede" style={{ marginTop: 16 }}>Camera calibration is outsourced to a specialist after bodywork—we arrange it as part of the repair and verify the systems before the car leaves. Calibration isn&rsquo;t a checkbox; it&rsquo;s a procedure, and we confirm it actually works before pickup.</p>
          </div>

          <div style={{ marginTop: 72 }}>
            <div className="kicker">Insurance &amp; supplements</div>
            <h2>We handle the whole claim.</h2>
            <p className="lede">We handle the whole claim: the estimate, the adjuster, and the supplements. When we find more damage once the car is apart—and that happens on most collision jobs—we document it, photograph it, and send the supplement to your insurer ourselves. You don&rsquo;t chase the adjuster. You don&rsquo;t argue about what&rsquo;s covered. That&rsquo;s our job.</p>
            <p className="lede" style={{ marginTop: 16 }}>We work with all major insurers. The shop choice is yours by law—you don&rsquo;t have to use the shop your insurance recommends.</p>
          </div>

          <div style={{ marginTop: 72 }}>
            <div className="kicker">Rental while yours is in the shop</div>
            <h2>Drop yours off. Drive a Tesla out.</h2>
            <p className="lede">While your Tesla is with us, you can drive an on-site Tesla rental through our sister company, EV+ Auto Rentals LLC—a separate rental company at the same address. Drop your car off, pick up the rental, same trip. Subject to availability—ask at the estimate.</p>
          </div>

          <div style={{ marginTop: 72 }}>
            <div className="kicker">Reviews</div>
            <h2>What customers say.</h2>
            <p className="lede">Five-star reviews from Tesla owners after a collision repair—photos included where customers posted them with their review.</p>
            <div className="quotes" style={{ marginTop: 40 }}>
              {reviews.map((r) => (
                <div className="q" key={r.name}>
                  <div style={{ color: "var(--acc)", letterSpacing: 2, marginBottom: 12 }}>★★★★★</div>
                  &ldquo;{r.quote}&rdquo;
                  {r.photos.length > 0 && (
                    <div style={{ display: "grid", gridTemplateColumns: `repeat(${r.photos.length}, 1fr)`, gap: 8, marginTop: 18 }}>
                      {r.photos.map((p) => (
                        <figure key={p.src.slice(0, 40)} style={{ margin: 0 }}>
                          <img src={p.src} alt={p.alt} style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 10, display: "block" }} />
                          {p.label && <figcaption style={{ fontSize: 12, color: "var(--dim)", marginTop: 6, textAlign: "center" }}>{p.label}</figcaption>}
                        </figure>
                      ))}
                    </div>
                  )}
                  <div className="who">— {r.name}{r.loc ? ` · ${r.loc}` : ""} · {r.date}</div>
                  <div style={{ marginTop: 10, fontSize: 13 }}>
                    <a href={r.href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc)" }}>Read the full review on {r.source} →</a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 72 }}>
            <div className="kicker">The EV+ accident process</div>
            <h2>From crash to keys in 5 steps.</h2>
            <div className="steps">
              {steps.map((s) => (
                <div className="step" key={s.n}>
                  <div className="n">{s.n}</div>
                  <h4>{s.t}</h4>
                  <p>{s.d}</p>
                </div>
              ))}
            </div>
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
            <div className="kicker">Local collision pages</div>
            <h2>Collision help, by neighborhood.</h2>
            <p className="lede">
              <a href="/collision-repair-los-angeles" style={{ color: "var(--acc)" }}>Collision Repair in Los Angeles</a>
              {" · "}
              <a href="/bumper-repair-burbank" style={{ color: "var(--acc)" }}>Bumper Repair in Burbank</a>
              {" · "}
              <a href="/paint-refinish-van-nuys" style={{ color: "var(--acc)" }}>Paint &amp; Refinish in Van Nuys</a>
              {" · "}
              <a href="/collision-repair-glendale" style={{ color: "var(--acc)" }}>Collision Repair in Glendale</a>
              {" · "}
              <a href="/collision-repair-north-hollywood" style={{ color: "var(--acc)" }}>Collision Repair in North Hollywood</a>
              {" · "}
              <a href="/collision-repair-tujunga" style={{ color: "var(--acc)" }}>Collision Repair in Tujunga</a>
              {" · "}
              <a href="/collision-repair-santa-clarita" style={{ color: "var(--acc)" }}>Collision Repair in Santa Clarita</a>
              {" · "}
              <a href="/collision-repair-reseda" style={{ color: "var(--acc)" }}>Collision Repair in Reseda</a>
            </p>
          </div>

          <div className="cta-band">
            <h2>Had an accident? Send photos, get an estimate—no appointment needed to start.</h2>
            <div className="hero-ctas">
              <a className="btn" href="/book?lane=accident">Get a photo estimate</a>
              <a className="btn btn-ghost" href="tel:+18182817757">Call/text (818) 281-7757</a>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
