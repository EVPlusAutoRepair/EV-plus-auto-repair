import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import MobileCallBar from "@/components/MobileCallBar";
import ChatWidget from "@/components/ChatWidget";
import LeadChatWidget from "@/components/LeadChatWidget";

const GA4_ID = "G-Q8E63EG89R";
const CLARITY_ID = "yy0b1zw9j4";

export const metadata: Metadata = {
  metadataBase: new URL("https://evplusautorepair.com"),
  title: "Tesla Service & Collision Repair in Los Angeles | EV+ Auto Repair",
  description:
    "Tesla service, EV body shop & collision repair in Los Angeles. Maintenance, batteries, accident repair, insurance claims. Family-owned, Sun Valley. (818) 281-7757.",
  alternates: { canonical: "https://evplusautorepair.com/" },
  openGraph: {
    title: "EV+ Auto Repair — Independent Tesla Service & Collision Repair, Los Angeles",
    description:
      "Your Tesla, serviced and repaired by people who specialize in Teslas. Free estimates, 6-12 months labor warranty, on-site Tesla rentals.",
    type: "website",
    images: [{ url: "https://evplusautorepair.com/og.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoBodyShop",
    name: "EV+ Auto Repair",
    image: "https://evplusautorepair.com/og.jpg",
    url: "https://evplusautorepair.com",
    telephone: "+1-818-281-7757",
    email: "info@evplusautorepair.com",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "9755 Glenoaks Blvd",
      addressLocality: "Sun Valley",
      addressRegion: "CA",
      postalCode: "91352",
      addressCountry: "US",
    },
    geo: { "@type": "GeoCoordinates", latitude: 34.24, longitude: -118.29 },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "15:00" },
    ],
    aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "30" },
    sameAs: ["https://www.instagram.com/evplusautorepair/"],
  };
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {/* GA4 as plain static <script> tags in <head>: Next.js Script with
            afterInteractive does not render into the served HTML head, and
            Search Console's Google Analytics verification method requires a
            static gtag.js snippet in <head>. Same tracking, static markup. */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA4_ID}');`,
          }}
        />
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${CLARITY_ID}");`}
        </Script>
      </head>
      <body>{children}<MobileCallBar /><ChatWidget /><LeadChatWidget /></body>
    </html>
  );
}
