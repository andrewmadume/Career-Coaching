import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import Contact from "./Contact";
import Legal from "./Legal";
import {
  About,
  Services,
  Who,
  Process,
  Packages,
  Resources,
  Article,
  NotFound,
} from "./Pages";
import {
  Meta,
  Header,
  Footer,
  Intro,
  FAQ,
  Testimonials,
  CTA,
  WhatsApp,
} from "./components";
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Meta />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/who-we-help" element={<Who />} />
          <Route path="/process" element={<Process />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:slug" element={<Article />} />
          <Route
            path="/faq"
            element={
              <>
                <Intro
                  eyebrow="FREQUENTLY ASKED QUESTIONS"
                  title="A clearer picture, before you begin."
                />
                <section className="section container narrow">
                  <FAQ />
                </section>
                <CTA />
              </>
            }
          />
          <Route
            path="/testimonials"
            element={
              <>
                <Intro
                  eyebrow="CLIENT FEEDBACK"
                  title="Future stories of growth."
                >
                  Genuine client feedback has not yet been supplied. All entries
                  below are clearly marked placeholders.
                </Intro>
                <section className="section container">
                  <Testimonials />
                </section>
                <CTA />
              </>
            }
          />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book" element={<Contact booking />} />
          <Route path="/privacy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
          <Route path="/cookies" element={<Legal kind="cookies" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <div className="floating-whatsapp">
        <WhatsApp className="whatsapp-float" children="WhatsApp" />
      </div>
    </>
  );
}
