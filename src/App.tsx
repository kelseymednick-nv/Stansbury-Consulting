// @ts-nocheck
import { useState, useEffect } from "react";

const COLORS = {
  cream: "#fdf7eb",
  crimson: "#8a1c1c",
  terracotta: "#d64933",
  amber: "#ffb627",
  peach: "#f4bfa3",
  teal: "#3a6b6c",
  gold: "#dea243",
  plum: "#773344",
  white: "#ffffff",
};

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@400;500;700&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

.ks-site {
  font-family: 'DM Sans', sans-serif;
  background: #fdf7eb;
  color: #8a1c1c;
  overflow-x: hidden;
}

.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  background: #3a6b6c;
  z-index: 100;
  transition: box-shadow 0.3s;
}
.nav.scrolled { box-shadow: 0 2px 20px rgba(0,0,0,0.2); }
.nav-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 2rem;
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nav-logo {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.4rem;
  font-weight: 700;
  color: #fdf7eb;
  cursor: pointer;
  letter-spacing: 0.02em;
}
.nav-links { display: flex; gap: 2.5rem; align-items: center; }
.nav-link {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #fdf7eb;
  cursor: pointer;
  transition: color 0.2s;
  border: none; background: none;
}
.nav-link:hover { color: #ffb627; }
.nav-link.active { color: #ffb627; }
.nav-hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  border: none;
  background: none;
  padding: 4px;
}
.nav-hamburger span {
  display: block;
  width: 24px; height: 2px;
  background: #fdf7eb;
  transition: all 0.3s;
}
.nav-mobile {
  display: none;
  flex-direction: column;
  background: #3a6b6c;
  padding: 1.5rem 2rem;
  gap: 1.5rem;
  border-top: 1px solid rgba(255,255,255,0.1);
}
.nav-mobile.open { display: flex; }
.nav-mobile .nav-link { font-size: 0.875rem; }

.section { padding: 6rem 2rem; }
.section-peach { background: #f4bfa3; }
.section-cream { background: #fdf7eb; }
.section-teal { background: #3a6b6c; }
.section-plum { background: #773344; }

.container { max-width: 1100px; margin: 0 auto; }
.container-narrow { max-width: 720px; margin: 0 auto; }

.section-label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #d64933;
  margin-bottom: 1rem;
  display: block;
}
.section-label-light { color: #f4bfa3; }

.section-heading {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 700;
  color: #8a1c1c;
  line-height: 1.15;
  margin-bottom: 1.5rem;
}
.section-heading-light { color: #fdf7eb; }

.body-text {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.75;
  color: #8a1c1c;
  margin-bottom: 1.25rem;
}
.body-text-light { color: rgba(253,247,235,0.85); }
.body-text-muted { color: rgba(138,28,28,0.7); }

.gold-rule { border: none; border-top: 1px solid #dea243; margin: 0; }

.btn-primary {
  display: inline-block;
  background: #d64933;
  color: #fdf7eb;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 0.875rem 2.5rem;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s;
}
.btn-primary:hover { background: #8a1c1c; transform: translateY(-1px); }

.btn-secondary {
  display: inline-block;
  background: transparent;
  color: #8a1c1c;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 0.875rem 2.5rem;
  border-radius: 4px;
  border: 2px solid #8a1c1c;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-secondary:hover { background: #8a1c1c; color: #fdf7eb; }

.text-link {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 700;
  color: #d64933;
  cursor: pointer;
  background: none;
  border: none;
  transition: color 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}
.text-link:hover { color: #8a1c1c; }

.hero {
  min-height: 100vh;
  background: #fdf7eb;
  display: flex;
  align-items: center;
  padding-top: 68px;
  position: relative;
  overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute;
  top: -20%; right: -10%;
  width: 600px; height: 600px;
  background: radial-gradient(circle, rgba(244,191,163,0.3) 0%, transparent 70%);
  pointer-events: none;
}
.hero::after {
  content: '';
  position: absolute;
  bottom: -10%; left: -5%;
  width: 400px; height: 400px;
  background: radial-gradient(circle, rgba(222,162,67,0.15) 0%, transparent 70%);
  pointer-events: none;
}
.hero-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 6rem 2rem;
  position: relative;
  z-index: 1;
}
.hero-label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #d64933;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.hero-label::before {
  content: '';
  display: block;
  width: 32px; height: 2px;
  background: #dea243;
}
.hero-headline {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 700;
  color: #8a1c1c;
  line-height: 1.08;
  max-width: 800px;
  margin-bottom: 1.75rem;
}
.hero-headline em { font-style: italic; color: #d64933; }
.hero-sub {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.125rem;
  line-height: 1.7;
  color: rgba(138,28,28,0.75);
  max-width: 560px;
  margin-bottom: 2.75rem;
}
.hero-btns { display: flex; gap: 1.25rem; align-items: center; flex-wrap: wrap; }

.cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-top: 3rem;
}
.card {
  background: #fdf7eb;
  border: 1px solid #dea243;
  border-top: 3px solid transparent;
  border-radius: 4px;
  padding: 2rem;
  cursor: pointer;
  transition: all 0.25s;
}
.card:hover {
  border-top-color: #d64933;
  box-shadow: 0 8px 32px rgba(138,28,28,0.12);
  transform: translateY(-3px);
}
.card-num {
  font-family: 'Cormorant Garamond', serif;
  font-size: 2.5rem;
  font-weight: 700;
  color: rgba(222,162,67,0.4);
  line-height: 1;
  margin-bottom: 1rem;
}
.card-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.375rem;
  font-weight: 700;
  color: #8a1c1c;
  margin-bottom: 0.75rem;
  line-height: 1.2;
}
.card-body {
  font-size: 0.9375rem;
  line-height: 1.65;
  color: rgba(138,28,28,0.75);
  margin-bottom: 1.5rem;
}

.bullet-list { list-style: none; margin: 1.5rem 0; }
.bullet-item {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  margin-bottom: 1.125rem;
  font-size: 1.0625rem;
  line-height: 1.65;
  color: #8a1c1c;
}
.bullet-dash { color: #ffb627; font-weight: 700; font-size: 1.25rem; flex-shrink: 0; margin-top: 0.05rem; }

.steps-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
  margin-top: 3rem;
  position: relative;
}
.steps-grid::before {
  content: '';
  position: absolute;
  top: 2rem;
  left: calc(16.667% + 1rem);
  right: calc(16.667% + 1rem);
  height: 1px;
  background: #dea243;
  z-index: 0;
}
.step { position: relative; z-index: 1; }
.step-num {
  font-family: 'Cormorant Garamond', serif;
  font-size: 3.5rem;
  font-weight: 700;
  color: #ffb627;
  line-height: 1;
  margin-bottom: 1rem;
}
.step-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.375rem;
  font-weight: 700;
  color: #8a1c1c;
  margin-bottom: 0.75rem;
}
.step-body { font-size: 0.9375rem; line-height: 1.7; color: rgba(138,28,28,0.75); }

.service-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: start;
}
.service-list { list-style: none; margin-top: 1.5rem; }
.service-list-item {
  display: flex;
  gap: 0.875rem;
  align-items: flex-start;
  margin-bottom: 0.875rem;
  font-size: 1rem;
  line-height: 1.6;
  color: rgba(138,28,28,0.85);
}
.service-list-dash { color: #dea243; font-weight: 700; flex-shrink: 0; margin-top: 0.1rem; }

.bring-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem 3rem;
  margin-top: 2rem;
}

.cta-section { text-align: center; padding: 6rem 2rem; }

.form-field { margin-bottom: 1.75rem; }
.form-label {
  display: block;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #d64933;
  margin-bottom: 0.5rem;
}
.form-input {
  width: 100%;
  padding: 0.875rem 1rem;
  border: 1px solid #dea243;
  border-radius: 4px;
  background: #fdf7eb;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  color: #8a1c1c;
  transition: border-color 0.2s;
  outline: none;
}
.form-input:focus { border-color: #d64933; box-shadow: 0 0 0 3px rgba(214,73,51,0.1); }
.form-textarea { resize: vertical; min-height: 140px; }
.form-success {
  background: rgba(58,107,108,0.1);
  border: 1px solid #3a6b6c;
  border-radius: 4px;
  padding: 1.5rem;
  color: #3a6b6c;
  font-weight: 500;
  text-align: center;
  margin-top: 1rem;
}

.footer { background: #3a6b6c; color: #fdf7eb; padding: 4rem 2rem 2rem; }
.footer-inner { max-width: 1100px; margin: 0 auto; }
.footer-top {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 3rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid rgba(222,162,67,0.3);
  margin-bottom: 2rem;
}
.footer-name { font-family: 'Cormorant Garamond', serif; font-size: 1.5rem; font-weight: 700; color: #fdf7eb; margin-bottom: 0.375rem; }
.footer-title { font-size: 0.8125rem; color: rgba(253,247,235,0.65); }
.footer-nav { display: flex; flex-direction: column; gap: 0.875rem; }
.footer-nav-link {
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(253,247,235,0.8);
  cursor: pointer;
  background: none; border: none;
  text-align: left;
  transition: color 0.2s;
}
.footer-nav-link:hover { color: #ffb627; }
.footer-location { font-size: 0.9375rem; color: rgba(253,247,235,0.7); line-height: 1.6; }
.footer-bottom { font-size: 0.8125rem; color: rgba(253,247,235,0.4); text-align: center; }

.page-header { background: #fdf7eb; padding: 9rem 2rem 4rem; border-bottom: 1px solid #dea243; }
.page-header-inner { max-width: 720px; }
.page-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(2.75rem, 5vw, 4rem);
  font-weight: 700;
  color: #8a1c1c;
  line-height: 1.1;
  margin-bottom: 1.25rem;
}

.about-intro-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: start; }
.about-sidebar { position: sticky; top: 100px; }
.big-quote {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.75rem;
  font-style: italic;
  font-weight: 600;
  color: #d64933;
  line-height: 1.35;
  border-left: 3px solid #dea243;
  padding-left: 1.5rem;
  margin-top: 2rem;
}

@media (max-width: 768px) {
  .nav-links { display: none; }
  .nav-hamburger { display: flex; }
  .cards-grid { grid-template-columns: 1fr; }
  .steps-grid { grid-template-columns: 1fr; gap: 2.5rem; }
  .steps-grid::before { display: none; }
  .service-layout { grid-template-columns: 1fr; gap: 2rem; }
  .bring-grid { grid-template-columns: 1fr; }
  .footer-top { grid-template-columns: 1fr; gap: 2rem; }
  .about-intro-grid { grid-template-columns: 1fr; gap: 2rem; }
  .about-sidebar { position: static; }
  .hero-btns { flex-direction: column; align-items: flex-start; }
  .section { padding: 4rem 1.25rem; }
}
`;

function Nav({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home", "About", "Services", "Contact"];
  const nav = (p) => {
    setPage(p);
    setMobileOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-inner">
        <span className="nav-logo" onClick={() => nav("Home")}>
          Stansbury Consulting
        </span>
        <div className="nav-links">
          {links.map((l) => (
            <button
              key={l}
              className={`nav-link${page === l ? " active" : ""}`}
              onClick={() => nav(l)}
            >
              {l}
            </button>
          ))}
        </div>
        <button
          className="nav-hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div className={`nav-mobile${mobileOpen ? " open" : ""}`}>
        {links.map((l) => (
          <button key={l} className="nav-link" onClick={() => nav(l)}>
            {l}
          </button>
        ))}
      </div>
    </nav>
  );
}

function Footer({ setPage }) {
  const nav = (p) => {
    setPage(p);
    window.scrollTo(0, 0);
  };
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-name">Stansbury Consulting</div>
            <div className="footer-title">
              Digital Operations & AI Consultant
            </div>
          </div>
          <nav className="footer-nav">
            {["Home", "About", "Services", "Contact"].map((l) => (
              <button
                key={l}
                className="footer-nav-link"
                onClick={() => nav(l)}
              >
                {l}
              </button>
            ))}
          </nav>
          <div className="footer-location">
            Based in Las Vegas, NV
            <br />
            Working with businesses locally and remotely.
          </div>
        </div>
        <div className="footer-bottom">
          © 2025 Stansbury Consulting · All rights reserved
        </div>
      </div>
    </footer>
  );
}

function HomePage({ setPage }) {
  const nav = (p) => {
    setPage(p);
    window.scrollTo(0, 0);
  };
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-label">Digital Operations & AI Consultant</div>
          <h1 className="hero-headline">
            Your business deserves a digital side that <em>actually works.</em>
          </h1>
          <p className="hero-sub">
            I build websites, integrate AI into everyday operations, and help
            businesses run smarter — without the overwhelm.
          </p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => nav("Contact")}>
              Let's Talk
            </button>
            <button className="btn-secondary" onClick={() => nav("Services")}>
              See What I Do →
            </button>
          </div>
        </div>
      </section>

      <hr className="gold-rule" />

      <section className="section section-cream">
        <div className="container">
          <span className="section-label">What I Do</span>
          <h2 className="section-heading" style={{ maxWidth: 560 }}>
            Three ways I help businesses grow smarter.
          </h2>
          <div className="cards-grid">
            {[
              {
                num: "01",
                title: "Web Design & Development",
                body: "Sites that look the part and do the work — built to convert, built to last.",
              },
              {
                num: "02",
                title: "AI Integration",
                body: "Practical AI that fits how your team actually works — no fluff, no abandoned tools.",
              },
              {
                num: "03",
                title: "Digital Operations Consulting",
                body: "Find what's slowing you down. Build systems that scale.",
              },
            ].map((c) => (
              <div key={c.num} className="card" onClick={() => nav("Services")}>
                <div className="card-num">{c.num}</div>
                <div className="card-title">{c.title}</div>
                <p className="card-body">{c.body}</p>
                <button className="text-link">Learn more →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-peach">
        <div className="container-narrow">
          <span className="section-label">Who This Is For</span>
          <h2 className="section-heading">You're in the right place if...</h2>
          <ul className="bullet-list">
            {[
              "You've outgrown your current website and know it's costing you customers.",
              "You keep hearing about AI but don't know what would actually help your business.",
              "Your team is spending too much time on tasks that should be automated.",
              "You want a digital partner who gets into the details — not just the strategy deck.",
            ].map((item, i) => (
              <li key={i} className="bullet-item">
                <span className="bullet-dash">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="body-text" style={{ marginTop: "1.5rem" }}>
            Whether you're in Las Vegas or across the country, I work with
            businesses that are serious about getting this right.
          </p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <span className="section-label">How It Works</span>
          <h2 className="section-heading">
            Simple from the first conversation.
          </h2>
          <div className="steps-grid">
            {[
              {
                num: "01",
                title: "Talk",
                body: "We start with a conversation. No forms, no pitch. Just an honest look at what you're working with and what you actually need.",
              },
              {
                num: "02",
                title: "Build",
                body: "I handle the execution — whether that's a new website, an AI workflow, or a full digital operations audit.",
              },
              {
                num: "03",
                title: "Hand Off",
                body: "You get something your team can actually own and run. No black boxes. No dependency on me to keep the lights on.",
              },
            ].map((s) => (
              <div key={s.num} className="step">
                <div className="step-num">{s.num}</div>
                <div className="step-title">{s.title}</div>
                <p className="step-body">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-peach cta-section">
        <div className="container">
          <span
            className="section-label"
            style={{ display: "block", textAlign: "center" }}
          >
            Ready?
          </span>
          <h2
            className="section-heading"
            style={{
              textAlign: "center",
              maxWidth: 600,
              margin: "1rem auto 1.25rem",
            }}
          >
            Ready to make your digital operations work for you?
          </h2>
          <p
            className="body-text"
            style={{
              textAlign: "center",
              maxWidth: 440,
              margin: "0 auto 2.5rem",
            }}
          >
            Let's figure out what you need and build toward it.
          </p>
          <div style={{ textAlign: "center" }}>
            <button className="btn-primary" onClick={() => nav("Contact")}>
              Get in Touch
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function AboutPage({ setPage }) {
  const nav = (p) => {
    setPage(p);
    window.scrollTo(0, 0);
  };
  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <span className="section-label">About</span>
          <h1 className="page-title">
            I help businesses get their digital side working the way it should.
          </h1>
        </div>
      </div>

      <section className="section section-cream">
        <div className="container">
          <div className="about-intro-grid">
            <div>
              <p className="body-text">
                I'm Kelsey. I'm a Digital Operations & AI Consultant based in
                Las Vegas, and I work with businesses everywhere that are trying
                to figure out how to use the internet — and increasingly, AI —
                to their actual advantage.
              </p>
              <p className="body-text">
                My background is in digital marketing and operations. For years
                I've managed the full digital stack for a growing brand:
                strategy, CRM, paid media, SEO, content, automation, and
                platform development. That's not a job title — it's the
                day-to-day. And it taught me where the real problems live, which
                is never where you think they do.
              </p>
              <p className="body-text">
                What I do now is bring that experience to other businesses. I'm
                the person you call when you need someone who can look at the
                whole picture — your website, your tools, your workflows, how it
                all fits together — and actually build toward something better.
              </p>
            </div>
            <div className="about-sidebar">
              <div className="big-quote">
                "I'm the person you call when you need someone who can look at
                the whole picture."
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-peach">
        <div className="container-narrow">
          <span className="section-label">How I Work</span>
          <h2 className="section-heading">
            Directly. Honestly. Without wasted motion.
          </h2>
          <p className="body-text">
            I don't come in and recommend the most complex solution. I start
            with what you actually need, build the clearest path to it, and
            explain everything along the way.
          </p>
          <p className="body-text">
            My goal is to leave every client more capable than when we started.
            That means building things you can own — not things that fall apart
            the second I'm not in the room.
          </p>
          <p className="body-text">
            I'm based in Las Vegas and work with clients locally and remotely.
            If you've got a project, a problem, or just a question — I'm
            straightforward to talk to.
          </p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container-narrow">
          <span className="section-label">What I Bring</span>
          <h2 className="section-heading">Areas I work in every day</h2>
          <div className="bring-grid">
            {[
              "Website design and development",
              "AI tool selection, integration, and training",
              "CRM strategy and automation",
              "Paid media strategy and account structure",
              "SEO and content operations",
              "Digital platform builds and internal tooling",
              "Performance reporting and analytics",
            ].map((item, i) => (
              <div key={i} className="bullet-item">
                <span className="bullet-dash">—</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-peach cta-section">
        <div className="container">
          <p
            className="body-text"
            style={{
              textAlign: "center",
              maxWidth: 480,
              margin: "0 auto 2rem",
            }}
          >
            If you want to work with someone who treats your business like it
            matters — reach out.
          </p>
          <div style={{ textAlign: "center" }}>
            <button className="btn-primary" onClick={() => nav("Contact")}>
              Let's Talk
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function ServicesPage({ setPage }) {
  const nav = (p) => {
    setPage(p);
    window.scrollTo(0, 0);
  };

  const services = [
    {
      num: "01",
      title: "Web Design & Development",
      headline: "A website that does what it's supposed to do.",
      bg: "section-cream",
      p1: "Most business websites look decent enough. The problem is they don't convert. They're hard to navigate, slow to load, or just don't communicate clearly what you do and why someone should choose you.",
      p2: "I design and build websites that fix that. Clean, fast, mobile-first, and written to move people to action. I handle both the design and the strategy — so the look and the words are working together, not at odds.",
      list: [
        "New website builds from scratch",
        "Existing site redesigns and rebuilds",
        "Landing pages and campaign pages",
        "Copywriting and messaging strategy",
        "Basic SEO setup and site structure",
      ],
      cta: "Let's Talk About Your Site",
    },
    {
      num: "02",
      title: "AI Integration",
      headline: "AI that fits the way your business actually runs.",
      bg: "section-peach",
      p1: "Everyone is talking about AI. Most businesses either ignore it entirely or try a tool, get frustrated, and give up. The problem isn't the technology — it's that nobody helped you figure out where it actually fits.",
      p2: "I work with businesses to identify the specific places AI can save time, reduce manual work, or improve how you communicate with customers. Then I help you implement it in a way your team can actually use and maintain.",
      list: [
        "AI-assisted content creation and editing workflows",
        "Customer communication automation",
        "Internal process automation and workflow design",
        "AI tool audits — figuring out what's worth your time",
        "Team training on AI tools and best practices",
      ],
      cta: "Let's Find What AI Can Do For You",
    },
    {
      num: "03",
      title: "Digital Operations Consulting",
      headline: "Find what's slowing you down. Build something that scales.",
      bg: "section-cream",
      p1: "Most businesses have a version of the same problem: the digital side grew fast, decisions got made reactively, and now there's a stack of tools that don't talk to each other, workflows nobody wrote down, and reporting that doesn't tell you what you need to know.",
      p2: "I help you untangle it. I audit your current setup, find the gaps, and build the systems and processes that let you operate more efficiently — and actually see what's working.",
      list: [
        "Full digital operations audits",
        "CRM strategy, setup, and flow architecture",
        "Email and SMS marketing systems",
        "Marketing performance reporting and dashboards",
        "Tech stack evaluation and consolidation",
        "Campaign infrastructure and management",
      ],
      cta: "Let's Look at Your Operations",
    },
  ];

  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <span className="section-label">Services</span>
          <h1 className="page-title">Three things I do well.</h1>
          <p
            className="body-text body-text-muted"
            style={{ marginTop: "0.75rem" }}
          >
            Every engagement starts with a conversation — not a package. Here's
            how I can help.
          </p>
        </div>
      </div>

      {services.map((s) => (
        <section key={s.num} className={`section ${s.bg}`}>
          <div className="container">
            <div className="service-layout">
              <div>
                <span className="section-label">
                  {s.num} — {s.title}
                </span>
                <h2 className="section-heading">{s.headline}</h2>
                <p className="body-text">{s.p1}</p>
                <p className="body-text">{s.p2}</p>
                <div style={{ marginTop: "2rem" }}>
                  <button
                    className="btn-primary"
                    onClick={() => nav("Contact")}
                  >
                    {s.cta}
                  </button>
                </div>
              </div>
              <div>
                <ul className="service-list">
                  {s.list.map((item, i) => (
                    <li key={i} className="service-list-item">
                      <span className="service-list-dash">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section section-peach cta-section">
        <div className="container">
          <span
            className="section-label"
            style={{ display: "block", textAlign: "center" }}
          >
            Not Sure?
          </span>
          <h2
            className="section-heading"
            style={{
              textAlign: "center",
              maxWidth: 560,
              margin: "1rem auto 1.25rem",
            }}
          >
            Not sure which one you need?
          </h2>
          <p
            className="body-text"
            style={{
              textAlign: "center",
              maxWidth: 480,
              margin: "0 auto 2.5rem",
            }}
          >
            That's what the first conversation is for. Tell me what's going on
            and we'll figure it out together.
          </p>
          <div style={{ textAlign: "center" }}>
            <button className="btn-primary" onClick={() => nav("Contact")}>
              Get in Touch
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <span className="section-label">Contact</span>
          <h1 className="page-title">Let's figure out what you need.</h1>
          <p
            className="body-text body-text-muted"
            style={{ marginTop: "0.75rem", maxWidth: 520 }}
          >
            Whether you have a specific project in mind or just a problem you're
            trying to solve, reach out. No pressure, no pitch — just a
            conversation.
          </p>
        </div>
      </div>

      <section className="section section-cream">
        <div className="container-narrow">
          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label className="form-label">Name</label>
                <input
                  className="form-input"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                />
              </div>
              <div className="form-field">
                <label className="form-label">Email</label>
                <input
                  className="form-input"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                />
              </div>
              <div className="form-field">
                <label className="form-label">What are you working on?</label>
                <textarea
                  className="form-input form-textarea"
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell me what's going on — no need to have it all figured out."
                />
              </div>
              <button
                className="btn-primary"
                type="submit"
                style={{ width: "100%" }}
              >
                Let's Talk
              </button>
            </form>
          ) : (
            <div className="form-success">
              <p
                style={{
                  fontSize: "1.25rem",
                  fontFamily: "Cormorant Garamond, serif",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                Message sent.
              </p>
              <p style={{ fontSize: "0.9375rem" }}>
                Thanks for reaching out, {form.name}. I'll be in touch soon.
              </p>
            </div>
          )}
        </div>
      </section>

      <section
        className="section section-peach"
        style={{ textAlign: "center" }}
      >
        <div className="container-narrow">
          <span
            className="section-label"
            style={{ display: "block", textAlign: "center" }}
          >
            Stay Connected
          </span>
          <h2 className="section-heading" style={{ textAlign: "center" }}>
            Not ready to reach out yet?
          </h2>
          <p className="body-text" style={{ textAlign: "center" }}>
            Follow along for practical takes on AI, digital operations, and
            building smarter. No noise — just the stuff that's actually useful.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              marginTop: "1.5rem",
            }}
          >
            <button className="btn-secondary">Instagram</button>
            <button className="btn-secondary">LinkedIn</button>
          </div>
        </div>
      </section>

      <section
        className="section section-cream"
        style={{ padding: "3rem 2rem", textAlign: "center" }}
      >
        <p
          className="body-text body-text-muted"
          style={{ textAlign: "center" }}
        >
          Based in Las Vegas, NV — working with businesses locally and remotely.
        </p>
      </section>
    </>
  );
}

export default function App() {
  const [page, setPage] = useState("Home");
  const pages = {
    Home: <HomePage setPage={setPage} />,
    About: <AboutPage setPage={setPage} />,
    Services: <ServicesPage setPage={setPage} />,
    Contact: <ContactPage />,
  };

  return (
    <div className="ks-site">
      <style>{styles}</style>
      <Nav page={page} setPage={setPage} />
      <main>{pages[page]}</main>
      <Footer setPage={setPage} />
    </div>
  );
}
