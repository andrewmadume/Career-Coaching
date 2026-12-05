import { Link } from "react-router-dom";
import { Check, Compass, ShieldCheck } from "lucide-react";
import { processSteps } from "./data";
import {
  photo,
  photos,
  ServiceCards,
  ResourceCards,
  FAQ,
  Testimonials,
  CTA,
  WhatsApp,
} from "./components";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="line" />
            CLARITY. CONFIDENCE. POSSIBILITY.
          </p>
          <h1>
            Build Your Career.
            <br />
            <em>
              Unlock Your
              <br />
              Potential.
            </em>
          </h1>
          <p>
            Find your direction. Develop your strengths. Take your next step
            with practical, personalised career guidance.
          </p>
          <div className="button-row">
            <Link className="button" to="/book">
              Book a Consultation
            </Link>
            <Link className="button outline" to="/services">
              Explore Our Services
            </Link>
          </div>
          <div className="hero-points">
            <span>
              <Check size={16} />
              Personalised guidance
            </span>
            <span>
              <Check size={16} />
              Practical next steps
            </span>
          </div>
        </div>
        <div className="hero-image">
          <img
            src={photo}
            alt="Professionals collaborating in a bright modern workspace"
            width="1400"
            height="1100"
            fetchPriority="high"
          />
          <div className="image-tag">
            <Compass size={32} />
            <div>
              <strong>Your ambition. A clearer direction.</strong>
              <span>Support for the career you want to build.</span>
            </div>
          </div>
          <span className="image-label">GROW WITH PURPOSE</span>
        </div>
      </section>
      <section className="promise-strip">
        <div className="container">
          <span>YOUR CAREER, WITH INTENTION</span>
          <p>Find your direction</p>
          <span className="strip-line" />
          <p>Build your confidence</p>
          <span className="strip-line" />
          <p>Move forward</p>
        </div>
      </section>
      <section className="section container welcome">
        <div>
          <p className="eyebrow">WELCOME TO CAREER COACHING</p>
          <h2>
            You don’t need every answer.
            <br />
            Just a place to start.
          </h2>
        </div>
        <div>
          <p className="large-copy">
            Whether you’re choosing your first career, looking for your next
            opportunity or ready for a change, a thoughtful plan can make the
            path ahead clearer.
          </p>
          <p>
            We help you explore your options, articulate your value and develop
            the skills to take purposeful action.
          </p>
          <Link className="text-link" to="/about">
            Get to know our approach
          </Link>
        </div>
      </section>
      <section className="section pale">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">HOW WE CAN HELP</p>
              <h2>Support for your next step.</h2>
            </div>
            <Link className="text-link" to="/services">
              View all services
            </Link>
          </div>
          <ServiceCards limit={6} />
        </div>
      </section>
      <section className="section container split-feature">
        <div className="feature-photo">
          <img
            src={photos[1]}
            alt="A group of young professionals discussing ideas around a table"
            loading="lazy"
            width="800"
            height="700"
          />
          <span className="photo-caption">
            Different starting points. Meaningful next steps.
          </span>
        </div>
        <div>
          <p className="eyebrow">WHO WE HELP</p>
          <h2>
            Wherever you are,
            <br />
            there’s a way forward.
          </h2>
          <p>
            From your first application to your next leadership challenge,
            coaching meets you at your career stage.
          </p>
          <div className="audience-chips">
            {[
              "Learners & students",
              "Graduates & job seekers",
              "Professionals & career changers",
              "Leaders & organisations",
            ].map((x) => (
              <span key={x}>
                <Check size={17} />
                {x}
              </span>
            ))}
          </div>
          <Link className="button outline" to="/who-we-help">
            Find your starting point
          </Link>
        </div>
      </section>
      <section className="section navy">
        <div className="container">
          <p className="eyebrow">WHY CAREER COACHING</p>
          <h2>
            Thoughtful guidance.
            <br />
            Practical progress.
          </h2>
          <div className="values-grid">
            {[
              [
                "Personal to you",
                "Your interests, circumstances and ambitions shape the conversation.",
              ],
              [
                "Built around action",
                "Turn reflection into manageable goals and meaningful next steps.",
              ],
              [
                "Space to grow",
                "Build self-awareness and skills you can continue to develop.",
              ],
            ].map(([h, p]) => (
              <div key={h}>
                <ShieldCheck size={27} />
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE COACHING PROCESS</p>
            <h2>
              Clarity becomes a plan.
              <br />A plan becomes progress.
            </h2>
          </div>
          <Link className="text-link" to="/process">
            Explore the process
          </Link>
        </div>
        <div className="process-preview">
          {processSteps.slice(0, 3).map(([h, p], i) => (
            <div key={h}>
              <span className="step-number">0{i + 1}</span>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section pale">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CAREER NOTES</p>
              <h2>A little insight. A useful next step.</h2>
            </div>
            <Link className="text-link" to="/resources">
              Explore resources
            </Link>
          </div>
          <ResourceCards limit={3} />
        </div>
      </section>
      <section className="section container">
        <p className="eyebrow">CLIENT PERSPECTIVES</p>
        <h2>A space for future client stories.</h2>
        <p className="section-copy">
          These clearly marked placeholders will be replaced with genuine,
          approved feedback.
        </p>
        <Testimonials />
      </section>
      <section className="section pale">
        <div className="container faq-home">
          <div>
            <p className="eyebrow">A FEW THINGS TO KNOW</p>
            <h2>
              Questions before
              <br />
              your next step?
            </h2>
            <Link className="text-link" to="/faq">
              View all FAQs
            </Link>
            <div className="whatsapp-home">
              <WhatsApp />
            </div>
          </div>
          <FAQ limit={4} />
        </div>
      </section>
      <CTA />
    </>
  );
}
