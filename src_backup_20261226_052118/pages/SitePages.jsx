import React from 'react';
import { ArrowRight, CheckCircle2, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import TrustStrip from '../components/TrustStrip';
import ServiceCard from '../components/ServiceCard';
import DependencyManifest from '../components/DependencyManifest';
import Projects from '../components/Projects';
import AboutCard from '../components/AboutCard';
import About from '../components/About';
import ContactCTA from '../components/ContactCTA';
import { HOME_COPY, PROCESS_STEPS, SERVICES, WHY_WORK_WITH_ME } from '../data/portfolioData';
import { handleSpotlightMove, useReveal } from '../hooks/useMotion';

function RevealSection({ children, className = '' }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

function FinalCTABanner({ location, secondaryTo = '/projects', secondaryLabel = 'View Projects' }) {
  return (
    <section className="final-cta-section">
      <div className="container">
        <div className="final-cta-box glass-card spotlight-card" onMouseMove={handleSpotlightMove}>
          <div>
            <span className="section-tag">NEXT STEP</span>
            <h2>{HOME_COPY.finalTitle}</h2>
            <p>{HOME_COPY.finalDescription}</p>
          </div>
          <div className="final-cta-actions">
            <ContactCTA className="btn btn-primary" location={location} label="Scope Your Project (2-Min Brief)" />
            <Link className="btn btn-secondary" to={secondaryTo}>
              {secondaryLabel} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
      <style>{`
        .final-cta-section { padding: 2.5rem 0 clamp(4.75rem, 8.5vw, 6.75rem); }
        .final-cta-box {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.65rem;
          padding: clamp(1.75rem, 4vw, 2.65rem);
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.09), rgba(19, 23, 32, 0.95));
          border-color: rgba(16, 185, 129, 0.3);
        }
        .final-cta-box h2 { margin: 0.45rem 0 0.5rem; font-size: clamp(1.45rem, 3vw, 2rem); }
        .final-cta-box p { margin: 0; max-width: 580px; color: var(--text-secondary); font-size: 0.94rem; }
        .final-cta-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
      `}</style>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="process-section">
      <div className="container">
        <span className="section-tag">{HOME_COPY.processEyebrow}</span>
        <h2>{HOME_COPY.processTitle}</h2>
        <div className="process-grid">
          {PROCESS_STEPS.map((step) => (
            <div className="process-card glass-card spotlight-card" key={step.title} onMouseMove={handleSpotlightMove}>
              <span className="process-step-num mono">{step.code}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .process-section { padding: clamp(4rem, 7vw, 5.75rem) 0; }
        .process-section h2 { margin: 0.5rem 0 1.75rem; font-size: clamp(1.65rem, 3.5vw, 2.3rem); }
        .process-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.25rem; }
        .process-card { padding: 1.45rem; }
        .process-step-num { display: inline-block; margin-bottom: 0.65rem; color: var(--accent-bright); font-size: 0.76rem; font-weight: 600; }
        .process-card h3 { margin: 0 0 0.45rem; font-size: 1.08rem; }
        .process-card p { margin: 0; color: var(--text-muted); font-size: 0.87rem; line-height: 1.58; }
      `}</style>
    </section>
  );
}

export function HomePage() {
  return (
    <main>
      <Hero />
      <TrustStrip />

      <RevealSection>
        <section className="home-services-section">
          <div className="container">
            <div className="section-head-row">
              <div>
                <span className="section-tag">SERVICES</span>
                <h2>{HOME_COPY.servicesTitle}</h2>
                <p>{HOME_COPY.servicesDescription}</p>
              </div>
              <Link className="btn btn-secondary" to="/services">
                Full Specs &amp; FAQs <ArrowRight size={16} />
              </Link>
            </div>
            <div className="services-grid">
              {SERVICES.map((service) => <ServiceCard key={service.id} service={service} compact />)}
            </div>
            <DependencyManifest />
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <Projects featuredOnly />
      </RevealSection>

      <RevealSection>
        <section className="why-section">
          <div className="container">
            <span className="section-tag">{HOME_COPY.whyEyebrow}</span>
            <h2>{HOME_COPY.whyTitle}</h2>
            <div className="why-grid">
              {WHY_WORK_WITH_ME.map((item) => (
                <div className="why-card glass-card spotlight-card" key={item.title} onMouseMove={handleSpotlightMove}>
                  <div className="why-top">
                    <CheckCircle2 size={18} className="why-icon" />
                    <span className="mono why-code">{item.code}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <ProcessSection />
      </RevealSection>

      <RevealSection>
        <section className="home-about-section">
          <div className="container">
            <AboutCard />
          </div>
        </section>
      </RevealSection>

      <FinalCTABanner location="home-final" secondaryTo="/projects" secondaryLabel="View Projects" />

      <style>{`
        .home-services-section, .why-section { padding: clamp(4.25rem, 7.5vw, 6.25rem) 0; }
        .section-head-row { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 1rem; margin-bottom: 2rem; }
        .section-head-row h2, .why-section h2 { margin: 0.55rem 0 0.45rem; font-size: clamp(1.75rem, 3.6vw, 2.45rem); }
        .section-head-row p { max-width: 640px; margin: 0; color: var(--text-muted); font-size: 0.94rem; }
        .services-grid, .why-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.35rem; }
        .why-grid { margin-top: 1.65rem; }
        .why-card { padding: 1.5rem; }
        .why-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem; }
        .why-icon { color: var(--accent-bright); }
        .why-code { font-size: 0.68rem; color: var(--text-muted); }
        .why-card h3 { margin: 0 0 0.45rem; font-size: 1.08rem; }
        .why-card p { margin: 0; color: var(--text-muted); font-size: 0.88rem; line-height: 1.58; }
        .home-about-section { padding: 1.75rem 0 1.25rem; }
      `}</style>
    </main>
  );
}

export function ServicesPage() {
  return (
    <main className="services-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-tag">SERVICES</span>
          <h1>{HOME_COPY.servicesTitle}</h1>
          <p>{HOME_COPY.servicesDescription}</p>
        </div>
      </section>

      <section className="services-list-section">
        <div className="container">
          <div className="services-grid">
            {SERVICES.map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
          <DependencyManifest />
        </div>
      </section>

      <ProcessSection />
      <FinalCTABanner location="services-final" secondaryTo="/projects" secondaryLabel="View Projects" />

      <style>{`
        .page-hero { padding: clamp(3.5rem, 7vw, 5.25rem) 0 1.75rem; }
        .page-hero h1 { margin: 0.55rem 0 0.6rem; font-size: clamp(2rem, 4.5vw, 3.1rem); max-width: 780px; }
        .page-hero p { margin: 0; max-width: 660px; color: var(--text-muted); font-size: 0.98rem; }
        .services-list-section { padding: 1.5rem 0 2.75rem; }
        .services-list-section .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.45rem; }
      `}</style>
    </main>
  );
}

export function WorkPage() {
  return (
    <main>
      <Projects />
      <FinalCTABanner location="projects-final" secondaryTo="/services" secondaryLabel="View Services" />
    </main>
  );
}

export function AboutStoryPage() {
  return (
    <main>
      <About />
      <FinalCTABanner location="about-final" secondaryTo="/projects" secondaryLabel="View Projects" />
    </main>
  );
}

export function NotFoundPage() {
  return (
    <main className="not-found-section">
      <div className="container">
        <div className="not-found-card glass-card">
          <span className="section-tag">404</span>
          <h1>Page not found</h1>
          <p className="mono">The requested route could not be found.</p>
          <Link className="btn btn-primary" to="/">
            <Terminal size={15} /> Back to Home
          </Link>
        </div>
      </div>
      <style>{`
        .not-found-section { padding: 5.5rem 0; }
        .not-found-card { max-width: 520px; margin: 0 auto; padding: 2.5rem 2rem; text-align: center; }
        .not-found-card h1 { margin: 0.65rem 0; font-size: 2rem; }
        .not-found-card p { margin: 0 0 1.5rem; color: var(--text-muted); font-size: 0.88rem; }
      `}</style>
    </main>
  );
}