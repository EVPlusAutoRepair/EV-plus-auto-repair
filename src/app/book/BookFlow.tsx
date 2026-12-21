"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import CalendlyEmbed from "./CalendlyEmbed";
import { useSearchParams } from "next/navigation";
import DatePicker from "@/components/DatePicker";

type Lane = "service" | "accident" | null;
type Status = "idle" | "sending" | "sent" | "error";

const SERVICE_OPTIONS: [string, string][] = [
  ["inspection", "Free inspection — not sure what's wrong"],
  ["maintenance", "Maintenance / scheduled service"],
  ["suspension", "Suspension / steering noise or vibration"],
  ["cabin-filter", "Cabin filter replacement"],
  ["radiator-cleaning", "Radiator cleaning"],
  ["drive-unit-oil", "Drive-unit oil service"],
  ["tire-rotation", "Tire rotation"],
  ["12v", "12V battery"],
  ["16v", "16V lithium battery"],
  ["diagnostics", "Diagnostics / warning light"],
  ["brakes", "Brake service"],
  ["alignment", "Wheel alignment"],
  ["hv-battery", "HV battery concern"],
  ["other", "Something else"],
];

const MODELS = ["Model 3", "Model Y", "Model S", "Model X", "Cybertruck"];

function useQuery() {
  const params = useSearchParams();
  return {
    lane: params.get("lane") as Lane | null,
    service: params.get("service"),
  };
}

function LanePreselect({ onPick }: { onPick: (l: Lane, s?: string | null) => void }) {
  const { lane, service } = useQuery();
  useEffect(() => {
    if (lane === "accident" || lane === "service") onPick(lane, service);
  }, [lane, service, onPick]);
  return null;
}

async function postForm(form: HTMLFormElement, lane: Lane): Promise<{ ok: boolean; error?: string }> {
  const data = new FormData(form);
  data.set("lane", lane || "");

  // Client-side photo guard: keep the total payload comfortably under the
  // serverless request limit. Anything bigger → text the photos instead.
  const files = data.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  const total = files.reduce((n, f) => n + f.size, 0);
  if (total > 4 * 1024 * 1024) {
    return {
      ok: false,
      error:
        "Those photos are too large to upload. Try fewer/smaller photos, or text them to (818) 281-7757 after sending.",
    };
  }

  const res = await fetch("/api/book", { method: "POST", body: data });
  const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (json.ok) {
    // GA4 conversion: one booking_submit event per successful website
    // booking (marked as a Key event in GA4 Admin). Fire-and-forget —
    // never let analytics break a booking.
    try {
      const w = window as unknown as {
        gtag?: (command: string, event: string, params?: Record<string, string>) => void;
      };
      w.gtag?.("event", "booking_submit", { lane: lane || "", method: "website_form" });
    } catch {}
    return { ok: true };
  }
  if (json.error === "not_configured") {
    return {
      ok: false,
      error:
        "Online booking isn't switched on yet — please call or text (818) 281-7757 and we'll take care of you right away.",
    };
  }
  return { ok: false, error: json.error || "Something went wrong. Please call or text (818) 281-7757." };
}

const CALENDLY_INSPECTION = "https://calendly.com/evplusautorepair-info/inspection";
const CALENDLY_DIAGNOSTIC = "https://calendly.com/evplusautorepair-info/diagnostic";

function SentCard({ accident, service }: { accident?: boolean; service?: string | null }) {
  const calendlyUrl = service === "diagnostics" ? CALENDLY_DIAGNOSTIC : CALENDLY_INSPECTION;
  return (
    <div className="form-card" style={{ textAlign: "center" }}>
      <h3 style={{ fontSize: 24, marginBottom: 12 }}>Request received.</h3>
      <p className="lede">
        {accident ? (
          <>Thanks — <b style={{ color: "var(--txt)" }}>Tracey will call you</b>. We don&rsquo;t do self-booking for collision repairs because every accident needs a human look first. Urgent? Call <a href="tel:+18182817757" style={{ color: "var(--acc)" }}>(818) 281-7757</a>.</>
        ) : (
          <>Thanks — we&rsquo;ll call or text you shortly to confirm. Need us now? Call <a href="tel:+18182817757" style={{ color: "var(--acc)" }}>(818) 281-7757</a>.</>
        )}
      </p>
      {!accident && (
        <>
          <h4 style={{ fontSize: 20, margin: "28px 0 6px" }}>Want to lock in your time now?</h4>
          <p className="form-note" style={{ marginTop: 0 }}>Pick a slot below — or just wait for our call/text to confirm.</p>
          <CalendlyEmbed url={calendlyUrl} />
        </>
      )}
    </div>
  );
}

function ErrorNote({ error }: { error: string }) {
  return (
    <p className="form-note" role="alert" style={{ color: "#ff9d9d", fontSize: 14, marginTop: 16 }}>
      {error}
    </p>
  );
}

const honeypot = (
  <input
    name="website"
    tabIndex={-1}
    autoComplete="off"
    aria-hidden="true"
    style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0 }}
  />
);

const privacyNote = (
  <p className="form-note">
    By starting or sending a booking, you agree to be contacted about your request. See our{" "}
    <a href="/privacy" style={{ color: "var(--acc)" }}>Privacy Policy</a>.
  </p>
);


// Draft + partial-booking recovery.
// - Saves what's typed to localStorage so a returning visitor finds the
//   form pre-filled instead of feeling like their booking "didn't save".
// - If the visitor leaves with a phone number typed but never submits,
//   beacons the partial details to /api/book/partial so the shop gets an
//   email and can call them back.
function useBookingDraft(lane: "service" | "accident") {
  const formRef = useRef<HTMLFormElement | null>(null);
  const sentOkRef = useRef(false);
  const lastPartialRef = useRef("");
  const startedRef = useRef(false);
  const key = `ev-book-draft-${lane}`;

  // Restore a saved draft on mount.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return;
      const data = JSON.parse(raw) as Record<string, string>;
      Object.entries(data).forEach(([k, v]) => {
        const el = form.elements.namedItem(k) as
          | HTMLInputElement
          | HTMLSelectElement
          | HTMLTextAreaElement
          | null;
        if (el && "value" in el && !el.value && v) el.value = v;
      });
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Partial capture: beacon on leave (visibility hidden / pagehide /
  // unmount) once a phone number exists — that includes step-1-only
  // abandonment. Dedupe by content signature, not once-ever, so leaving
  // at step 2 still sends the fuller details even if an earlier
  // visibility-hidden fired at step 1. Deliberately NOT fired on
  // Continue: that would email a "didn't finish" alert for every
  // completer too. Server rate-limits to 2 alerts/IP/30min.
  const notifyPartial = useCallback(() => {
    const form = formRef.current;
    if (!form || sentOkRef.current) return;
    const data = new FormData(form);
    data.set("lane", lane);
    const phone = String(data.get("phone") || "").replace(/\D/g, "");
    if (phone.length < 7) return;
    const sig = [...data.entries()]
      .filter(([, v]) => typeof v === "string")
      .map(([k, v]) => `${k}=${v}`)
      .join("&");
    if (sig === lastPartialRef.current) return;
    lastPartialRef.current = sig;
    try {
      navigator.sendBeacon("/api/book/partial", data);
    } catch {}
  }, [lane]);

  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === "hidden") notifyPartial();
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", notifyPartial);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", notifyPartial);
      // Unmount (back to lane picker, navigation) after typing counts too.
      notifyPartial();
    };
  }, [notifyPartial]);

  // GA4 funnel: first keystroke in the form. Fires once per form mount.
  // Exposed as markStarted so goStep2 can also fire it: a restored draft
  // pre-fills name+phone without any typing, so a visitor can reach step 2
  // with booking_start never fired (Nov 23, 2026 fix).
  const trackStart = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    try {
      const w = window as unknown as {
        gtag?: (command: string, event: string, params?: Record<string, string>) => void;
      };
      w.gtag?.("event", "booking_start", { lane, method: "website_form" });
    } catch {}
  }, [lane]);

  const onInput = useCallback(() => {
    const form = formRef.current;
    if (!form) return;
    // GA4 funnel: first keystroke in the form. Fires once per form mount,
    // so the funnel reads views -> lane picked -> started typing -> submitted.
    // Fire-and-forget — never let analytics break a booking.
    trackStart();
    const data = new FormData(form);
    const obj: Record<string, string> = {};
    data.forEach((v, k) => {
      if (typeof v === "string" && k !== "website" && k !== "photos") obj[k] = v;
    });
    try {
      localStorage.setItem(key, JSON.stringify(obj));
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const markSent = useCallback(() => {
    sentOkRef.current = true;
    try {
      localStorage.removeItem(key);
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { formRef, onInput, markSent, markStarted: trackStart };
}

// GA4 funnel: which step of the two-step form a visitor reaches, so the
// booking funnel reads views -> lane picked -> started typing -> step 2 ->
// submitted. Fire-and-forget — never let analytics break a booking.
function trackBookingStep(lane: "service" | "accident", step: number) {
  try {
    const w = window as unknown as {
      gtag?: (command: string, event: string, params?: Record<string, string>) => void;
    };
    w.gtag?.("event", "booking_step", { lane, step: String(step) });
  } catch {}
}

// Inline validation (Dec 21, 2026 Clarity review): native browser bubbles
// were the only error signal, and on mobile they are easy to miss — one
// visitor hit Send twice with no Tesla model chosen and left. Both forms
// now name every missing field in a persistent summary and scroll to the
// first one. Forms carry noValidate so the bubbles never compete with it.
type FieldSpec = { name: string; label: string; ok?: (v: string) => boolean };

function missingFields(form: HTMLFormElement, specs: FieldSpec[]): { label: string; el: HTMLElement | null }[] {
  const data = new FormData(form);
  const out: { label: string; el: HTMLElement | null }[] = [];
  for (const spec of specs) {
    const v = String(data.get(spec.name) || "").trim();
    const valid = spec.ok ? spec.ok(v) : v.length > 0;
    if (!valid) {
      const named = form.elements.namedItem(spec.name);
      const el =
        named instanceof RadioNodeList
          ? (named[0] as HTMLElement | undefined) ?? null
          : (named as HTMLElement | null);
      out.push({ label: spec.label, el });
    }
  }
  return out;
}

function showMissing(missing: { label: string; el: HTMLElement | null }[]) {
  const first = missing[0]?.el;
  if (!first) return;
  first.scrollIntoView({ behavior: "smooth", block: "center" });
  window.setTimeout(() => first.focus({ preventScroll: true }), 350);
}

const STEP1_FIELDS: FieldSpec[] = [
  { name: "name", label: "your full name" },
  { name: "phone", label: "a full phone number", ok: (v) => v.replace(/\D/g, "").length >= 7 },
];

function MissingNote({ missing }: { missing: string[] }) {
  if (!missing.length) return null;
  return (
    <p className="form-note" role="alert" style={{ color: "#ff9d9d", fontSize: 15, marginTop: 16 }}>
      Almost there — still need: <b>{missing.join(", ")}</b>.
    </p>
  );
}

// Tesla model as tap-friendly chips instead of a native select — the
// select was the observed step-2 failure point in Clarity recordings.
function ModelPicker() {
  return (
    <div>
      <label>Tesla model *</label>
      <div className="model-chips">
        {MODELS.map((m) => (
          <label key={m} className="model-chip">
            <input type="radio" name="model" value={m} required /> {m}
          </label>
        ))}
      </div>
    </div>
  );
}

function ServiceForm({ defaultService }: { defaultService?: string | null }) {
  const draft = useBookingDraft("service");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [sentService, setSentService] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [missing, setMissing] = useState<string[]>([]);
  const [svc, setSvc] = useState<string | null>(defaultService ?? null);

  // A restored draft may have already set the service select — pick that up
  // so the free-inspection note shows without the visitor re-picking.
  useEffect(() => {
    const form = draft.formRef.current;
    const sel = form?.elements.namedItem("service") as HTMLSelectElement | null;
    if (sel?.value) setSvc(sel.value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goStep2 = () => {
    const form = draft.formRef.current;
    if (!form) return;
    const miss = missingFields(form, STEP1_FIELDS);
    if (miss.length) {
      setMissing(miss.map((m) => m.label));
      showMissing(miss);
      return;
    }
    setMissing([]);
    draft.markStarted();
    trackBookingStep("service", 2);
    setStep(2);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const miss = missingFields(e.currentTarget, [
      { name: "model", label: "your Tesla model" },
      { name: "year", label: "the year", ok: (v) => /^\d{4}$/.test(v) },
      { name: "service", label: "what you need" },
    ]);
    if (miss.length) {
      setMissing(miss.map((m) => m.label));
      showMissing(miss);
      return;
    }
    setMissing([]);
    setStatus("sending");
    setError("");
    const svc = new FormData(e.currentTarget).get("service");
    const r = await postForm(e.currentTarget, "service");
    if (r.ok) {
      draft.markSent();
      setSentService(typeof svc === "string" ? svc : null);
      setStatus("sent");
    } else {
      setStatus("error");
      setError(r.error || "");
    }
  };

  if (status === "sent") return <SentCard service={sentService} />;
  return (
    <form className="form-card" noValidate onSubmit={submit} ref={draft.formRef} onInput={(e) => { draft.onInput(); if (missing.length) setMissing([]); void e; }}>
      <h3 style={{ fontSize: 24, marginBottom: 6 }}>Book service</h3>
      <p className="form-note" style={{ marginTop: 0 }}>Fill this out — we confirm every request by phone or text.</p>
      {honeypot}
      <p className="form-note" style={{ marginTop: 0 }}>Step {step} of 2 — {step === 1 ? "You" : "Your Tesla & service"}</p>
      <div style={step === 1 ? undefined : { display: "none" }}>
        <div className="form-row">
          <div><label>Full name *</label><input name="name" required placeholder="Jane Doe" autoComplete="name" /></div>
          <div><label>Phone *</label><input name="phone" required type="tel" pattern="[0-9()+. -]{7,}" title="Please enter a full phone number" placeholder="(818) 555-0123" autoComplete="tel" /></div>
        </div>
        <div className="sticky-action">
          <MissingNote missing={missing} />
          <button className="btn" type="button" onClick={goStep2} style={{ width: "100%" }}>Continue →</button>
        </div>
      </div>
      <div style={step === 2 ? undefined : { display: "none" }}>
        <ModelPicker />
        <div className="form-row">
          <div><label>Year *</label><input name="year" required inputMode="numeric" placeholder="2022" /></div>
          <div><label>VIN (optional)</label><input name="vin" placeholder="5YJ…" /></div>
        </div>
        <label>What do you need? *</label>
        <select name="service" required defaultValue={defaultService || ""} onChange={(e) => setSvc(e.target.value)}>
          <option value="">Select…</option>
          {SERVICE_OPTIONS.map(([v, label]) => (<option key={v} value={v}>{label}</option>))}
        </select>
        {svc === "inspection" && (
          <p className="form-note">This is a FREE one-hour inspection. If your issue isn&rsquo;t something we can diagnose in one hour, we&rsquo;ll call you.</p>
        )}
        <div className="form-row">
          <div><label>Preferred date (optional)</label><DatePicker name="date" /></div>
          <div><label>Need a Tesla rental? (optional)</label>
            <select name="rental"><option>Not sure yet</option><option>Yes</option><option>No</option></select>
          </div>
        </div>
        <label>Details (optional)</label><textarea name="details" placeholder="Describe the issue, noises, warning messages…" />
        <button className="btn" type="button" onClick={() => setStep(1)} style={{ marginTop: 24, width: "100%", background: "none", border: "1px solid var(--line)", color: "var(--txt)" }}>← Back</button>
        <div className="sticky-action">
          <MissingNote missing={missing} />
          <button className="btn" type="submit" disabled={status === "sending"} style={{ width: "100%" }}>
            {status === "sending" ? "Sending…" : "Send service request"}
          </button>
        </div>
        {status === "error" && <ErrorNote error={error} />}
      </div>
      {privacyNote}
    </form>
  );
}

function AccidentForm() {
  const draft = useBookingDraft("accident");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [step, setStep] = useState(1);
  const [missing, setMissing] = useState<string[]>([]);

  const goStep2 = () => {
    const form = draft.formRef.current;
    if (!form) return;
    const miss = missingFields(form, STEP1_FIELDS);
    if (miss.length) {
      setMissing(miss.map((m) => m.label));
      showMissing(miss);
      return;
    }
    setMissing([]);
    draft.markStarted();
    trackBookingStep("accident", 2);
    setStep(2);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const miss = missingFields(e.currentTarget, [
      { name: "model", label: "your Tesla model" },
      { name: "year", label: "the year", ok: (v) => /^\d{4}$/.test(v) },
      { name: "vin", label: "the VIN" },
      { name: "damage", label: "a damage description" },
    ]);
    if (miss.length) {
      setMissing(miss.map((m) => m.label));
      showMissing(miss);
      return;
    }
    setMissing([]);
    setStatus("sending");
    setError("");
    const r = await postForm(e.currentTarget, "accident");
    if (r.ok) {
      draft.markSent();
      setStatus("sent");
    }
    else {
      setStatus("error");
      setError(r.error || "");
    }
  };

  if (status === "sent") return <SentCard accident />;
  return (
    <form className="form-card" noValidate onSubmit={submit} ref={draft.formRef} onInput={(e) => { draft.onInput(); if (missing.length) setMissing([]); void e; }}>
      <h3 style={{ fontSize: 24, marginBottom: 6 }}>Accident intake</h3>
      <p className="form-note" style={{ marginTop: 0 }}>No self-booking for collision — send this and Tracey calls you back. The more detail, the faster your estimate.</p>
      {honeypot}
      <p className="form-note" style={{ marginTop: 0 }}>Step {step} of 2 — {step === 1 ? "You" : "Your Tesla & the accident"}</p>
      <div style={step === 1 ? undefined : { display: "none" }}>
        <div className="form-row">
          <div><label>Full name *</label><input name="name" required placeholder="Jane Doe" autoComplete="name" /></div>
          <div><label>Phone *</label><input name="phone" required type="tel" pattern="[0-9()+. -]{7,}" title="Please enter a full phone number" placeholder="(818) 555-0123" autoComplete="tel" /></div>
        </div>
        <div className="sticky-action">
          <MissingNote missing={missing} />
          <button className="btn" type="button" onClick={goStep2} style={{ width: "100%" }}>Continue →</button>
        </div>
      </div>
      <div style={step === 2 ? undefined : { display: "none" }}>
        <h4 style={{ fontSize: 16, margin: "4px 0 10px" }}>Your Tesla</h4>
        <ModelPicker />
        <div className="form-row">
          <div><label>Year *</label><input name="year" required inputMode="numeric" placeholder="2022" /></div>
          <div><label>VIN *</label><input name="vin" required placeholder="5YJ…" /></div>
        </div>
        <h4 style={{ fontSize: 16, margin: "20px 0 10px" }}>Insurance</h4>
        <div className="form-row">
          <div><label>Insurance company (optional)</label><input name="insurance" placeholder="e.g. GEICO" /></div>
          <div><label>Claim number (optional)</label><input name="claim" placeholder="If you have one" /></div>
        </div>
        <label>Insurance contact / adjuster (optional)</label><input name="adjuster" placeholder="Name + phone, if assigned" />
        <h4 style={{ fontSize: 16, margin: "20px 0 10px" }}>The damage</h4>
        <label>Damage description *</label><textarea name="damage" required placeholder="What happened, which panels are damaged, is the car drivable?" />
        <label>Photos of the damage (optional)</label>
        <input type="file" name="photos" accept="image/*" multiple />
        <p className="form-note">Up to 6 photos. Tip: four-corner photos (front, rear, both sides) plus close-ups of the damage get you the fastest estimate. Or text photos to <a href="tel:+18182817757" style={{ color: "var(--acc)" }}>(818) 281-7757</a> after sending.</p>
        <label>Need a Tesla rental while we repair? (optional)</label>
        <select name="rental"><option>Yes</option><option>Not sure yet</option><option>No</option></select>
        <button className="btn" type="button" onClick={() => setStep(1)} style={{ marginTop: 24, width: "100%", background: "none", border: "1px solid var(--line)", color: "var(--txt)" }}>← Back</button>
        <div className="sticky-action">
          <MissingNote missing={missing} />
          <button className="btn" type="submit" disabled={status === "sending"} style={{ width: "100%" }}>
            {status === "sending" ? "Sending…" : "Send accident intake"}
          </button>
        </div>
        {status === "error" && <ErrorNote error={error} />}
      </div>
      {privacyNote}
    </form>
  );
}

export default function BookFlow() {
  const [lane, setLane] = useState<Lane>(null);
  const [service, setService] = useState<string | null>(null);

  // Analytics-only: record which lane a visitor enters, so the booking
  // funnel can be read as views -> lane picked -> started typing
  // (booking_start, first keystroke in the form) -> submitted.
  // Fire-and-forget — never let analytics break a booking.
  const trackLane = (l: "service" | "accident") => {
    try {
      const w = window as unknown as {
        gtag?: (command: string, event: string, params?: Record<string, string>) => void;
      };
      w.gtag?.("event", "lane_pick", { lane: l });
    } catch {}
  };

  return (
    <>
      <Suspense>
        <LanePreselect onPick={(l, s) => { setLane((cur) => cur ?? l); if (s) setService(s); if (l) trackLane(l); }} />
      </Suspense>
      {!lane && (
        <>
        <div className="lane-grid">
          <div className="lane" onClick={() => { setLane("service"); trackLane("service"); }} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && (setLane("service"), trackLane("service"))}>
            <h3>I need service</h3>
            <p>Maintenance, repairs, inspections, batteries, diagnostics — anything that isn&rsquo;t an accident.</p>
            <span className="btn">Start service request</span>
          </div>
          <div className="lane" onClick={() => { setLane("accident"); trackLane("accident"); }} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && (setLane("accident"), trackLane("accident"))}>
            <h3>I had an accident</h3>
            <p>Collision damage, insurance claim, photo estimate. Tracey calls you back personally.</p>
            <span className="btn">Start accident intake</span>
          </div>
        </div>
        <p className="form-note" style={{ textAlign: "center", marginTop: 16 }}>
          Two quick steps — name and phone first, then your Tesla. We confirm every request by phone or text.
        </p>
        </>
      )}
      {lane && (
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <button onClick={() => setLane(null)} style={{ background: "none", border: "none", color: "var(--acc)", cursor: "pointer", fontSize: 15, fontWeight: 600 }}>← Back to both lanes</button>
        </div>
      )}
      {lane === "service" && <ServiceForm defaultService={service} />}
      {lane === "accident" && <AccidentForm />}
    </>
  );
}
