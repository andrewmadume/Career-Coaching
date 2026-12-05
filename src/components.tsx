import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Compass,
  FileText,
  MessagesSquare,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
  Users,
  RefreshCw,
  Building2,
  ChevronDown,
  MessageCircle,
  CalendarDays,
} from "lucide-react";
import { services, faqs, articles } from "./data";
import { business, siteOrigin, siteBase } from "./config";
export const icons = [
  Compass,
  FileText,
  MessagesSquare,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
  Users,
  RefreshCw,
  Building2,
];
export const photo =
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85";
export const photos = [
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
];
export const nav = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/services", "Services"],
  ["/who-we-help", "Who We Help"],
  ["/process", "Coaching Process"],
  ["/packages", "Packages"],
  ["/resources", "Resources"],
  ["/contact", "Contact Us"],
];
export const titles: Record<string, string> = {
  "/": "Build Your Career. Unlock Your Potential.",
  "/about": "About Career Coaching",
  "/services": "Career Coaching Services",
  "/who-we-help": "Support for Every Career Stage",
  "/process": "Our Coaching Process",
  "/packages": "Coaching Packages & Pricing",
  "/resources": "Resources & Career Advice",
  "/testimonials": "Client Feedback",
  "/faq": "Frequently Asked Questions",
  "/contact": "Contact Career Coaching",
  "/book": "Book a Consultation",
  "/privacy": "Privacy Policy",
  "/terms": "Terms & Conditions",
  "/cookies": "Cookie Policy",
};
export function Meta() {
  const { pathname: rawPathname, hash } = useLocation();
  const pathname = rawPathname.replace(/\/+$/, "") || "/";
  useEffect(() => {
    window.scrollTo({ top: 0 });
    const a = articles.find((a) => pathname === "/resources/" + a.slug);
    document.title =
      (a?.title || titles[pathname] || "Page Not Found") + " | Career Coaching";
    const d =
      a?.intro ||
      "Explore career guidance, CV writing, interview preparation and professional development. Take a practical next step with Career Coaching.";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", d);
    const set = (key: string, value: string) => {
      let m = document.querySelector('meta[property="' + key + '"]');
      if (!m) {
        m = document.createElement("meta");
        m.setAttribute("property", key);
        document.head.appendChild(m);
      }
      m.setAttribute("content", value);
    };
    set("og:title", document.title);
    set("og:description", d);
    set("og:type", a ? "article" : "website");
    set("og:url", siteOrigin + siteBase + pathname);
    set("og:image", siteOrigin + siteBase + "/social-card.svg");
    let c = document.querySelector('link[rel="canonical"]');
    if (!c) {
      c = document.createElement("link");
      c.setAttribute("rel", "canonical");
      document.head.appendChild(c);
    }
    c.setAttribute("href", siteOrigin + siteBase + pathname);
    document.getElementById("main")?.focus({ preventScroll: true });
    if (hash)
      requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView(),
      );
  }, [pathname, hash]);
  return null;
}
export function Logo() {
  return (
    <Link className="logo" to="/" aria-label="Career Coaching home">
      <span className="logo-symbol">
        <span />
        <span />
        <span />
      </span>
      <span>
        Career<span className="logo-light">Coaching</span>
      </span>
    </Link>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="nav-wrap">
        <Logo />
        <button
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          className={open ? "open" : ""}
          aria-label="Main navigation"
        >
          {nav.map(([url, label]) => (
            <NavLink
              key={url}
              to={url}
              end={url === "/"}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <Link
            className="button small"
            to="/book"
            onClick={() => setOpen(false)}
          >
            Book a Consultation
          </Link>
        </nav>
      </div>
    </header>
  );
}
export function WhatsApp({
  children = "Enquire on WhatsApp",
  className = "text-link",
  service = "career coaching services",
}: {
  children?: React.ReactNode;
  className?: string;
  service?: string;
}) {
  const [notice, setNotice] = useState(false);
  const number = business.whatsapp.replace(/\D/g, "");
  return (
    <>
      <button
        className={className}
        onClick={() => {
          if (number)
            window.open(
              "https://wa.me/" +
                number +
                "?text=" +
                encodeURIComponent(
                  "Hello, I am interested in your " +
                    service +
                    ". I would like to enquire about booking a consultation.",
                ),
              "_blank",
              "noopener,noreferrer",
            );
          else setNotice(!notice);
        }}
      >
        <MessageCircle size={18} />
        {children}
      </button>
      {notice && (
        <span role="status" className="contact-notice">
          WhatsApp number awaiting confirmation.{" "}
          <Link to="/contact">Prepare an enquiry</Link>.
        </span>
      )}
    </>
  );
}
export function Intro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {children && <p className="lede">{children}</p>}
      </div>
    </section>
  );
}
export function CTA() {
  return (
    <section className="cta">
      <div className="container cta-inner">
        <div>
          <p className="eyebrow">YOUR NEXT CHAPTER</p>
          <h2>
            A clearer path starts
            <br />
            with a conversation.
          </h2>
          <p>
            Let’s explore where you are, where you want to go,
            <br className="desktop" /> and the steps that can help you get
            there.
          </p>
        </div>
        <div>
          <Link className="button gold" to="/book">
            <CalendarDays size={18} />
            Book a Consultation
          </Link>
          <p className="cta-note">A first step, at your own pace.</p>
        </div>
      </div>
    </section>
  );
}
export function ServiceCards({ limit = 9 }: { limit?: number }) {
  return (
    <div className="service-grid">
      {services.slice(0, limit).map((s, i) => {
        const Icon = icons[i];
        return (
          <article className="service-card" key={s.slug}>
            <Icon className="service-icon" size={27} />
            <h3>
              <Link to={"/services#" + s.slug}>{s.title}</Link>
            </h3>
            <p>{s.description}</p>
            <Link className="text-link" to={"/services#" + s.slug}>
              Explore service
            </Link>
          </article>
        );
      })}
    </div>
  );
}
export function ResourceCards({ limit = 10 }: { limit?: number }) {
  return (
    <div className="resource-grid">
      {articles.slice(0, limit).map((a, i) => (
        <article className="resource-card" key={a.slug}>
          <Link to={"/resources/" + a.slug} tabIndex={-1} aria-hidden="true">
            <img
              src={photos[i % 3]}
              alt=""
              loading="lazy"
              width="800"
              height="530"
            />
          </Link>
          <div>
            <span className="category">{a.category} · Sample guide</span>
            <h3>
              <Link to={"/resources/" + a.slug}>{a.title}</Link>
            </h3>
            <p>{a.intro}</p>
            <Link className="text-link" to={"/resources/" + a.slug}>
              Read the guide
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
export function FAQ({ limit = 10 }: { limit?: number }) {
  return (
    <div className="faq-list">
      {faqs.slice(0, limit).map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <ChevronDown size={20} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function Testimonials() {
  return (
    <div className="testimonial-grid">
      {["Career clarity", "Application confidence", "Professional growth"].map(
        (t) => (
          <article className="testimonial" key={t}>
            <span className="category">SAMPLE PLACEHOLDER</span>
            <h3>{t}</h3>
            <p>
              Genuine client feedback will appear here once supplied and
              approved for publication.
            </p>
            <span className="muted">No client endorsement is claimed.</span>
          </article>
        ),
      )}
    </div>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Logo />
          <p>
            Clarity for your career.
            <br />
            Confidence for your next step.
          </p>
          <WhatsApp />
        </div>
        <div>
          <h3>Company</h3>
          {[
            ["About Us", "/about"],
            ["Our Services", "/services"],
            ["Coaching Process", "/process"],
            ["Who We Help", "/who-we-help"],
            ["Contact Us", "/contact"],
          ].map(([t, u]) => (
            <Link key={u} to={u}>
              {t}
            </Link>
          ))}
        </div>
        <div>
          <h3>Services</h3>
          {services
            .slice(0, 7)
            .filter((_, i) => i !== 3)
            .map((s) => (
              <Link key={s.slug} to={"/services#" + s.slug}>
                {s.title.replace(" & Resume", "")}
              </Link>
            ))}
        </div>
        <div>
          <h3>Resources</h3>
          <Link to="/resources">Career Advice & Blog</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/faq">FAQs</Link>
          <Link to="/testimonials">Client Feedback</Link>
          <h3 className="footer-contact">Contact</h3>
          <span>{business.email || "Email awaiting confirmation"}</span>
          <span>{business.phone || "Phone awaiting confirmation"}</span>
          {business.socials.length === 0 && (
            <span>Social profiles awaiting confirmation</span>
          )}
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
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Career Coaching. All rights reserved.
        </span>
        <div>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/cookies">Cookie Policy</Link>
        </div>
      </div>
    </footer>
  );
}
