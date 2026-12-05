import { Intro, titles } from "./components";
export default function Legal({
  kind,
}: {
  kind: "privacy" | "terms" | "cookies";
}) {
  const sections =
    kind === "privacy"
      ? [
          [
            "Information you choose to share",
            "Enquiry forms ask for your name, email, relevant contact information and coaching preferences. Do not include identification documents, health details, financial records or other sensitive personal information.",
          ],
          [
            "How this website handles form data",
            "The current frontend validates and prepares an enquiry in your browser. It does not send form data to a business server or store it in browser storage. Downloaded drafts remain on your device. If configured later, email or WhatsApp handoffs send information only when you choose that option.",
          ],
          [
            "External services",
            "Hosting services may process technical request information such as IP addresses. Photographs are loaded from Unsplash, which receives a request from your browser. Email and WhatsApp use their own privacy terms when you choose to use them.",
          ],
          [
            "Your choices and contact",
            "You can leave the form without sending it and delete any downloaded draft. The business privacy contact, retention periods for received enquiries and formal data request process must be confirmed before live enquiry collection is enabled. Contact information is currently awaiting configuration.",
          ],
        ]
      : kind === "terms"
        ? [
            [
              "Website information",
              "This website introduces proposed career coaching services. Package details, pricing, coach credentials, availability and contact information remain subject to business confirmation.",
            ],
            [
              "Enquiries and appointments",
              "An enquiry is a request for information. A preferred date or time is not a reservation. Services, fees, scheduling, cancellations and delivery arrangements must be agreed directly before any coaching begins.",
            ],
            [
              "Coaching scope",
              "Career coaching supports reflection, preparation and development. It does not guarantee employment, promotion, salary increases or admission. No accredited psychological or psychometric assessment service is represented.",
            ],
            [
              "Resources and external links",
              "Sample guides offer general information and should be adapted to individual circumstances. External websites are subject to their own terms. Business-specific contractual terms will be added after review.",
            ],
          ]
        : [
            [
              "Cookies and local storage",
              "This website does not set analytics, advertising or preference cookies and does not store form entries in local storage. No optional tracking has been configured.",
            ],
            [
              "Third-party requests",
              "Photographs are requested from Unsplash. Hosting infrastructure and external services may process technical information under their own policies. Email and WhatsApp are only opened when you choose a configured handoff.",
            ],
            [
              "Future changes",
              "If analytics, embedded scheduling or other optional tracking is introduced, this notice and any required consent controls must be updated before those features are enabled.",
            ],
          ];
  return (
    <>
      <Intro eyebrow="WEBSITE INFORMATION" title={titles["/" + kind]}>
        Current website practices and service information.
      </Intro>
      <article className="section container article-body">
        <div className="notice">
          Business-specific details await confirmation and review. Updated
          December 2026.
        </div>
        {sections.map(([h, p]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </section>
        ))}
      </article>
    </>
  );
}
