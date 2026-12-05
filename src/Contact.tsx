import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { Compass, Download } from "lucide-react";
import { business } from "./config";
import { services } from "./data";
import { Intro, WhatsApp } from "./components";
export function EnquiryForm({ booking = false }: { booking?: boolean }) {
  const params = new URLSearchParams(useLocation().search);
  const [submitted, setSubmitted] = useState(false);
  const [draft, setDraft] = useState("");
  const [minDate] = useState(() => {
    const d = new Date();
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  });
  const [started] = useState(() => Date.now());
  const [error, setError] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    if (d.get("website")) {
      setError(
        "We could not prepare this enquiry. Please reload and try again.",
      );
      return;
    }
    if (Date.now() - started < 2000) {
      setError("Please review your details and submit again.");
      return;
    }
    const date = String(d.get("date") || "");
    if (booking && date < minDate) {
      setError("Please select today or a future date.");
      return;
    }
    const lines = Array.from(d.entries())
      .filter(([k]) => k !== "website")
      .map(([k, v]) => k.charAt(0).toUpperCase() + k.slice(1) + ": " + v);
    setDraft(
      (booking ? "Consultation booking request" : "Career Coaching enquiry") +
        "\n\n" +
        lines.join("\n") +
        "\n\nI understand this is an enquiry, not a confirmed appointment.",
    );
    setSubmitted(true);
    setError("");
    requestAnimationFrame(() => document.getElementById("submission")?.focus());
  }
  return (
    <form
      className="enquiry-form"
      onSubmit={submit}
      onChange={() => {
        if (submitted) setSubmitted(false);
      }}
    >
      <h2>
        {booking ? "Tell us about your next step." : "Start a conversation."}
      </h2>
      <p className="form-intro">
        {booking
          ? "Share your preferences. Availability and fees must be agreed before any appointment is confirmed."
          : "Share your goals and the support you’re interested in."}
      </p>
      <div className="form-grid">
        <label>
          Full name <span>*</span>
          <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          Email address <span>*</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
        <label>
          Contact number {booking && <span>*</span>}
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            required={booking}
            maxLength={30}
            pattern="[+0-9() .\-]{7,30}"
            title="Use 7 to 30 characters: numbers, spaces, parentheses, + or hyphens."
          />
        </label>
        <label>
          Service of interest <span>*</span>
          <select
            name="service"
            required
            defaultValue={params.get("service") || ""}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </label>
        {booking && (
          <>
            <label>
              Preferred date <span>*</span>
              <input type="date" name="date" min={minDate} required />
            </label>
            <label>
              Preferred time <span>*</span>
              <input type="time" name="time" required />
              <small>
                Time zone:{" "}
                <strong>
                  {Intl.DateTimeFormat().resolvedOptions().timeZone}
                </strong>
                . Subject to agreement.
              </small>
              <input
                type="hidden"
                name="timezone"
                value={Intl.DateTimeFormat().resolvedOptions().timeZone}
              />
            </label>
          </>
        )}
        <label className="full">
          Preferred consultation method <span>*</span>
          <select name="method" required defaultValue="">
            <option value="" disabled>
              Select your preference
            </option>
            <option>Online</option>
            <option>In person (location to be agreed)</option>
            <option>Please advise me</option>
          </select>
        </label>
        {params.get("package") && (
          <label className="full">
            Package
            <input
              name="package"
              readOnly
              value={params.get("package") || ""}
            />
          </label>
        )}
        <label className="full">
          {booking ? "Additional information" : "Message"}
          {!booking && <span> *</span>}
          <textarea
            name="message"
            required={!booking}
            rows={5}
            maxLength={3000}
            placeholder="Tell us a little about your goals. Please avoid sensitive personal information."
          />
        </label>
        <div className="honeypot" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>
      <label className="consent">
        <input type="checkbox" required />
        <span>
          I have read the <Link to="/privacy">Privacy Policy</Link> and
          understand this prepares an enquiry, not a confirmed booking.
        </span>
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button className="button" type="submit">
        Prepare {booking ? "booking request" : "enquiry"}
      </button>
      <p className="muted form-note">
        Your details stay in this page until you choose to download or send
        them. No form data is stored on our server.
      </p>
      {submitted && (
        <div id="submission" className="submission" role="status" tabIndex={-1}>
          <h3>Enquiry draft ready — not sent.</h3>
          <p>
            {business.email || business.whatsapp
              ? "Choose a method below to send your request. Sending does not confirm an appointment."
              : "Business contact channels are awaiting configuration. Download your draft to keep a copy; the business has not received your request."}
          </p>
          <pre>{draft}</pre>
          <div className="button-row">
            <button
              type="button"
              className="button small"
              onClick={() => {
                const u = URL.createObjectURL(
                  new Blob([draft], { type: "text/plain;charset=utf-8" }),
                );
                const a = document.createElement("a");
                a.href = u;
                a.download = "career-coaching-enquiry.txt";
                a.click();
                setTimeout(() => URL.revokeObjectURL(u), 1000);
              }}
            >
              <Download size={17} />
              Download draft
            </button>
            {business.email && (
              <a
                className="button outline small"
                href={
                  "mailto:" +
                  business.email +
                  "?subject=" +
                  encodeURIComponent("Career Coaching enquiry") +
                  "&body=" +
                  encodeURIComponent(draft)
                }
              >
                Open email app
              </a>
            )}
            {business.whatsapp && (
              <a
                className="button outline small"
                target="_blank"
                rel="noopener noreferrer"
                href={
                  "https://wa.me/" +
                  business.whatsapp.replace(/\D/g, "") +
                  "?text=" +
                  encodeURIComponent(draft)
                }
              >
                Send via WhatsApp
              </a>
            )}
          </div>
        </div>
      )}
    </form>
  );
}
export default function Contact({ booking = false }: { booking?: boolean }) {
  return (
    <>
      <Intro
        eyebrow={booking ? "BOOK A CONSULTATION" : "CONTACT US"}
        title={
          booking
            ? "Let’s explore what’s next."
            : "Your next chapter starts here."
        }
      >
        {booking
          ? "Request a conversation about your career goals. Your preferred date and time are subject to confirmation."
          : "Have a question or a goal in mind? Prepare an enquiry and take the first step."}
      </Intro>
      <section className="section container contact-layout">
        <EnquiryForm key={String(booking)} booking={booking} />
        <aside>
          <div className="contact-panel">
            <Compass size={32} />
            <h2>A little clarity can go a long way.</h2>
            <p>
              Tell us where you are in your career and what you would like to
              work towards.
            </p>
            <dl>
              {[
                ["Email", business.email],
                ["Phone", business.phone],
                ["Business location", business.address],
                ["Operating hours", business.hours],
              ].map(([h, p]) => (
                <div key={h}>
                  <dt>{h}</dt>
                  <dd>{p || "To be confirmed"}</dd>
                </div>
              ))}
            </dl>
            <WhatsApp className="button outline" />
            {business.socials.length > 0 && (
              <div>
                {business.socials.map((s) => (
                  <a
                    key={s.url}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className="notice">
            <strong>Before you submit</strong>
            <p>
              Business contact details, consultation availability and fees are
              awaiting confirmation. The form prepares a draft and does not
              reserve an appointment.
            </p>
          </div>
          <Link className="text-link" to="/faq">
            Read frequently asked questions
          </Link>
        </aside>
      </section>
    </>
  );
}
