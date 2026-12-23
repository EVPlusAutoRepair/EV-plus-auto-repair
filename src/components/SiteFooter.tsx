export default function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="f-grid">
          <div>
            <div className="logo" style={{ marginBottom: 16 }}><img src="/images/logo.png" alt="EV+ Auto Repair" /></div>
            <p><a href="https://www.google.com/maps/search/?api=1&query=9755+Glenoaks+Blvd%2C+Sun+Valley%2C+CA+91352" target="_blank" rel="noopener noreferrer">9755 Glenoaks Blvd, Sun Valley, CA 91352</a><br />(818) 281-7757<br />info@evplusautorepair.com</p>
            <p style={{ marginTop: 14 }}>Mon–Fri 9:00 AM–5:00 PM<br />Sat 10:00 AM–3:00 PM<br />Sun closed</p>
          </div>
          <div>
            <h5>Shop</h5>
            {/* Hidden until Stripe shipping is set up (Tracey, Oct 19) */}
            {/* <a href="/shop">Tesla Accessories</a> */}
            <a href="/service">Tesla Service</a>
            <a href="/collision">Tesla Collision Repair</a>
            <a href="/rentals">On-site Rentals</a>
            <a href="/blog">Blog</a>
            <a href="/about">About Us</a>
            <a href="/book">Book Now</a>
          </div>
          <div>
            <h5>Company</h5>
            <a href="/#reviews">Reviews</a>
            <a href="/#areas">Service Areas</a>
            <a href="tel:+18182817757">Call/Text</a>
            <a href="mailto:info@evplusautorepair.com">Email Us</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms</a>
            <a href="/terms/warranty">Warranty</a>
            <a href="/terms/payment-options">Payment Options</a>
            <a href="/terms/parts-sourcing">Parts Sourcing</a>
          </div>
        </div>
        <div className="fine">
          <span>© 2026 EV+ Auto Repair</span>
          <span>Rentals: EV+ Auto Rentals LLC</span>
        </div>
        <p style={{ fontSize: 12, marginTop: 16, color: "var(--dim)" }}>
          EV+ Auto Repair is independent and certified through BAR, the California Department of Consumer Affairs, Bureau of Automotive Repair, and not Tesla-certified. We are not affiliated with, approved by, endorsed by, or sponsored by Tesla, Inc.
        </p>
      </div>
    </footer>
  );
}
