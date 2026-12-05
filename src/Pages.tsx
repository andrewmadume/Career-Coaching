import { Link, useLocation } from "react-router-dom";
import { Check } from "lucide-react";
import { services, audiences, processSteps, packages, articles } from "./data";
import {
  Intro,
  CTA,
  ResourceCards,
  icons,
  photos,
  WhatsApp,
} from "./components";
export function About() {
  return (
    <>
      <Intro eyebrow="ABOUT US" title="Career growth, with you at the centre.">
        A practical, people-focused approach to exploring your potential and
        moving forward.
      </Intro>
      <section className="section container split-feature">
        <div>
          <img
            className="rounded-img"
            src={photos[0]}
            alt="Professionals in a collaborative office conversation"
            width="800"
            height="600"
          />
        </div>
        <div>
          <p className="eyebrow">WHO WE ARE</p>
          <h2>A partner in your next chapter.</h2>
          <p>
            Career Coaching is a career development service built around a
            simple idea: purposeful conversations and practical preparation can
            help people make more informed career decisions.
          </p>
          <p>
            Our approach combines reflection, planning and skill development.
            Your goals, circumstances and readiness shape the work we agree
            together.
          </p>
        </div>
      </section>
      <section className="section pale">
        <div className="container two-grid">
          <div>
            <p className="eyebrow">OUR MISSION</p>
            <h2>Make the next step clearer.</h2>
            <p>
              Support individuals in exploring career options, developing
              professional skills and creating practical plans for their growth.
            </p>
          </div>
          <div>
            <p className="eyebrow">OUR VISION</p>
            <h2>More purposeful working lives.</h2>
            <p>
              A future where people can make thoughtful career choices and
              continue learning throughout their professional lives.
            </p>
          </div>
        </div>
      </section>
      <section className="section container">
        <p className="eyebrow">OUR VALUES</p>
        <h2>How we approach the work.</h2>
        <div className="values-grid dark-text">
          {[
            [
              "Respect",
              "Your perspective, goals and circumstances deserve careful attention.",
            ],
            [
              "Integrity",
              "Clear expectations, honest communication and no unsupported promises.",
            ],
            [
              "Practical growth",
              "Manageable actions, continued learning and reflective progress.",
            ],
          ].map(([h, p]) => (
            <div key={h}>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
        <div className="editorial">
          <h2>Why career coaching matters</h2>
          <p>
            Career choices can feel complex when you face competing priorities
            or unfamiliar opportunities. Coaching creates dedicated time to
            think, research options and practise communicating your strengths.
          </p>
          <h2>Our commitment to your success</h2>
          <p>
            We aim to agree useful goals, support your active participation and
            review progress with you. Outcomes depend on many factors; coaching
            does not guarantee a job, promotion or admission.
          </p>
          <h2>Meet your coach</h2>
          <div className="notice">
            Coach profile awaiting verified details. Name, background,
            qualifications and any professional registrations will be added when
            provided. No credentials or experience claims are implied.
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Services() {
  return (
    <>
      <Intro
        eyebrow="OUR SERVICES"
        title="The right support for your next move."
      >
        Explore focused guidance for career decisions, stronger applications and
        continued professional growth.
      </Intro>
      <section className="section container service-details">
        {services.map((s, i) => {
          const Icon = icons[i];
          return (
            <article id={s.slug} key={s.slug}>
              <div>
                <span className="icon-box">
                  <Icon size={30} />
                </span>
                <h2>{s.title}</h2>
                <p className="large-copy">{s.short}</p>
                <p>{s.description}</p>
              </div>
              <div>
                <h3>What we can work on</h3>
                <ul className="check-list">
                  {s.benefits.map((b) => (
                    <li key={b}>
                      <Check size={18} />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="button-row">
                  <Link
                    className="button small"
                    to={"/book?service=" + encodeURIComponent(s.title)}
                  >
                    Book a Consultation
                  </Link>
                  <WhatsApp service={s.title} />
                </div>
              </div>
            </article>
          );
        })}
      </section>
      <CTA />
    </>
  );
}
export function Who() {
  return (
    <>
      <Intro eyebrow="WHO WE HELP" title="Your starting point is welcome here.">
        Career development looks different for everyone. Explore support that
        connects to your stage and goals.
      </Intro>
      <section className="section container">
        <div className="audience-grid">
          {audiences.map(([h, p], i) => {
            const Icon = icons[i % icons.length];
            return (
              <article className="audience-card" key={h}>
                <Icon size={28} />
                <h2>{h}</h2>
                <p>{p}</p>
                <Link className="text-link" to="/book">
                  Discuss your goals
                </Link>
              </article>
            );
          })}
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Process() {
  return (
    <>
      <Intro
        eyebrow="OUR COACHING PROCESS"
        title="A thoughtful process. A practical path."
      >
        We turn reflection into a plan, then support the work of moving forward.
      </Intro>
      <section className="section container timeline">
        {processSteps.map(([h, p], i) => (
          <article key={h}>
            <span className="step-number">0{i + 1}</span>
            <div>
              <h2>{h}</h2>
              <p>{p}</p>
            </div>
          </article>
        ))}
        <div className="notice">
          Coaching scope, fees, session duration and consultation arrangements
          must be agreed before sessions begin. Preferred dates are requests,
          subject to confirmation.
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Packages() {
  return (
    <>
      <Intro
        eyebrow="PACKAGES & PRICING"
        title="Choose a focus. Shape your support."
      >
        Explore suggested packages. Final scope, session lengths and fees will
        be confirmed in a personalised proposal.
      </Intro>
      <section className="section container">
        <div className="notice">
          Package outlines are editable starting points. Prices and session
          durations have not yet been supplied.
        </div>
        <div className="package-grid">
          {packages.map(([name, desc, items]) => (
            <article className="package-card" key={name as string}>
              <h2>{name}</h2>
              <p>{desc}</p>
              <strong className="price">Price to be confirmed</strong>
              <span className="muted">Session duration: to be confirmed</span>
              <ul className="check-list">
                {(items as string[]).map((x) => (
                  <li key={x}>
                    <Check size={18} />
                    {x}
                  </li>
                ))}
              </ul>
              <Link
                className="button outline"
                to={"/book?package=" + encodeURIComponent(name as string)}
              >
                Enquire about this package
              </Link>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
export function Resources() {
  return (
    <>
      <Intro
        eyebrow="RESOURCES & CAREER ADVICE"
        title="Ideas to help you move forward."
      >
        Practical starting points for clearer decisions, better preparation and
        continued learning.
      </Intro>
      <section className="section container">
        <div className="notice">
          Sample editorial content: these guides are introductory examples
          prepared for this website and await business review. They provide
          general guidance, not individual advice.
        </div>
        <ResourceCards />
      </section>
      <CTA />
    </>
  );
}
export function Article() {
  const loc = useLocation();
  const a = articles.find(
    (x) => loc.pathname.replace(/\/+$/, "") === "/resources/" + x.slug,
  );
  if (!a) return <NotFound />;
  return (
    <>
      <Intro
        eyebrow={a.category.toUpperCase() + " · SAMPLE GUIDE"}
        title={a.title}
      >
        {a.intro}
      </Intro>
      <article className="section container article-body">
        <Link className="text-link" to="/resources">
          All career resources
        </Link>
        <div className="notice">
          Sample content awaiting business review. General guidance only; adapt
          these suggestions to your circumstances.
        </div>
        {a.sections.map(([h, p]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </section>
        ))}
        <div className="article-action">
          <h2>Make this personal.</h2>
          <p>
            Explore how these ideas connect to your own goals in a consultation.
          </p>
          <Link className="button" to="/book">
            Enquire about coaching
          </Link>
        </div>
      </article>
      <section className="section pale">
        <div className="container">
          <h2>Keep exploring</h2>
          <div className="related">
            {articles
              .filter((x) => x.slug !== a.slug)
              .slice(0, 3)
              .map((x) => (
                <Link key={x.slug} to={"/resources/" + x.slug}>
                  {x.title}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
export function NotFound() {
  return (
    <>
      <Intro eyebrow="PAGE NOT FOUND" title="Let’s find your way back.">
        The page you requested is not available.
      </Intro>
      <div className="section container">
        <Link className="button" to="/">
          Return home
        </Link>
      </div>
    </>
  );
}
