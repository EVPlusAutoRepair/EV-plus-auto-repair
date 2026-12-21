import { Suspense } from "react";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import BookFlow from "./BookFlow";
import type { Metadata } from "next";

type BookProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const DEFAULT_META: Metadata = {
  title: "Book Tesla Service or Start an Accident Claim | EV+ Auto Repair",
  description:
    "Book Tesla service in Los Angeles or start an accident intake with photo estimate. Free inspections, on-site Tesla rentals, 12 months labor warranty. Call/text (818) 281-7757.",
  alternates: { canonical: "https://evplusautorepair.com/book" },
};

// Distinct titles/descriptions per booking lane so /book, /book?lane=service
// and /book?lane=accident no longer share one title tag. Next 16 passes
// searchParams as a Promise; awaiting it makes this route dynamic, which is
// fine for an interactive booking flow.
export async function generateMetadata({ searchParams }: BookProps): Promise<Metadata> {
  const sp = await searchParams;
  const lane = sp.lane;
  if (lane === "service") {
    return {
      title: "Book Tesla Service | EV+ Auto Repair",
      description:
        "Book Tesla service in Los Angeles — maintenance, inspections, batteries, diagnostics. Free inspections, 12 months labor warranty. Call/text (818) 281-7757.",
      alternates: { canonical: "https://evplusautorepair.com/book" },
    };
  }
  if (lane === "accident") {
    return {
      title: "Start an Accident Claim | EV+ Auto Repair",
      description:
        "Start a Tesla accident claim with a photo estimate — collision repair, insurance handled start to finish. Tracey calls you back personally. Call/text (818) 281-7757.",
      alternates: { canonical: "https://evplusautorepair.com/book" },
    };
  }
  return DEFAULT_META;
}

export default function Book() {
  return (
    <>
      <SiteNav />
      <div className="page-hero compact book-hero">
        <div className="wrap">
          <div className="kicker">Book</div>
          <h1>Two lanes. Pick yours.</h1>
          <p className="lede">Service requests get confirmed fast. Accident intakes go straight to Tracey—no self-booking for collision, because every accident deserves a human look first.</p>
        </div>
      </div>
      <section className="book-section">
        <div className="wrap">
          <Suspense>
            <BookFlow />
          </Suspense>
          <div className="cta-band" style={{ marginTop: 48 }}>
            <h2>Rather just talk to a human?</h2>
            <p className="lede" style={{ margin: "0 auto" }}>Call or text—Mon–Fri 9–5, Sat 10–3.</p>
            <div className="hero-ctas">
              <a className="btn" href="tel:+18182817757">Call/text (818) 281-7757</a>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
