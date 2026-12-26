import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Code2,
  Cpu,
  Layers,
  MessageCircle,
  Send,
  Sparkles,
  Wrench
} from 'lucide-react';
import AgentPipelineVisual from './components/AgentPipelineVisual';
import ArchitectureDrawer from './components/ArchitectureDrawer';
import CursorFollower from './components/CursorFollower';
import DemoFrame from './components/DemoFrame';
import FaqAccordion from './components/FaqAccordion';
import LanyardCard from './components/LanyardCard';
import MagneticButton from './components/MagneticButton';
import MissionControlContact from './components/MissionControlContact';
import TypewriterLoop from './components/TypewriterLoop';
import { CREDIBILITY_STRIP, KINETIC_PHRASES, PROFILE, PROJECTS, SHIPPING_STEPS } from './data/portfolio';

export default function App() {
  const [viewMode, setViewMode] = useState('engineer');
  const [inspected, setInspected] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 90);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || !el.clientWidth) return;
    const idx = Math.round(el.scrollLeft / (el.clientWidth * 0.88));
    setActiveSlide(Math.max(0, Math.min(PROJECTS.length - 1, idx)));
  };

  const scrollToSlide = (idx) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollTo({ left: idx * el.clientWidth * 0.92, behavior: 'smooth' });
    setActiveSlide(idx);
  };

  return (
    <div className="final-page">
      <CursorFollower />

      <header className="nav-glass">
        <div className="wrap nav-row">
          <a className="brand" href="#top">
            <Cpu size={18} />
            <span>{PROFILE.shortName}</span>
          </a>

          <div className="mode-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={viewMode === 'executive' ? 'is-active' : ''}
              onClick={() => setViewMode('executive')}
            >
              <Briefcase size={14} /> Executive
            </button>
            <button
              type="button"
              className={viewMode === 'engineer' ? 'is-active' : ''}
              onClick={() => setViewMode('engineer')}
            >
              <Code2 size={14} /> Engineer
            </button>
          </div>

          <nav className="nav-links">
            <a href="#work">Work</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap">
          <motion.div
            className="hero-left"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="live-pill mono">
              <Sparkles size={13} /> {PROFILE.availability}
            </div>

            <h1 className="hero-kinetic-slot">
              Building <TypewriterLoop phrases={KINETIC_PHRASES} />
            </h1>

            <p className="hero-copy">
              {viewMode === 'executive'
                ? 'Deterministic AI systems that cut manual ops, ground answers in real documents, and hand over 100% of the code.'
                : 'Code-first Python, LangGraph, hybrid ChromaDB + BM25 RAG, RAGAS evals, and FastAPI microservices.'}
            </p>

            <div className="hero-actions">
              <MagneticButton href="#contact" className="btn-primary-glow">
                Scope Your Project <ArrowUpRight size={16} />
              </MagneticButton>
              <MagneticButton href="#work" className="btn-glass">
                Explore Work
              </MagneticButton>
            </div>

            <a
              href="#work"
              className={`hero-scroll-cue mono ${scrolled ? 'is-hidden' : ''}`}
              aria-label="Scroll to projects"
            >
              <span className="cue-ring"><ArrowDown size={13} /></span>
              <span>Scroll to showcase</span>
            </a>
          </motion.div>

          <motion.div
            className="hero-right glass-panel"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <AgentPipelineVisual mode={viewMode} />
          </motion.div>
        </section>

        <section className="wrap credibility-wrap" aria-label="Engineering proof">
          <div className="credibility-grid">
            {CREDIBILITY_STRIP.map((item) => (
              <div className="cred-item glass-panel" key={item.label}>
                <span className="mono">{item.label}</span>
                <strong>{item.value}</strong>
                <small>{item.note}</small>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="section wrap">
          <div className="section-top">
            <div>
              <span className="eyebrow mono">Bento Showcase · 2x2 Grid</span>
              <h2>{viewMode === 'executive' ? 'Outcomes & Live Demo Loops' : 'Pipelines & Architectures'}</h2>
            </div>
            <span className="mode-badge mono">MODE: {viewMode.toUpperCase()}</span>
          </div>

          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="work-grid bento-2x2"
          >
            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                className="work-card glass-panel"
                data-cursor={project.demoUrl ? 'View Live' : 'Inspect'}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <DemoFrame project={project} />
                <div className="work-body">
                  <span className="domain mono">{project.domain}</span>
                  <h3>{project.title}</h3>
                  <p className="metric-line">
                    {viewMode === 'executive' ? project.roi : project.architectureNote}
                  </p>
                  <p className="summary">{project.summary}</p>
                  <div className="chips">
                    {project.stack.map((item) => (
                      <span key={item} className="mono">{item}</span>
                    ))}
                  </div>
                  <div className="card-cta-row">
                    <button type="button" className="card-btn primary" onClick={() => setInspected(project)}>
                      <Layers size={14} /> Pipeline
                    </button>
                    {project.demoUrl && (
                      <a className="card-btn" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        Demo <ArrowUpRight size={14} />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a className="card-btn" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                        {project.demoData ? 'GitHub Org' : 'Code'} <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="carousel-dots" aria-label="Project slides">
            {PROJECTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                aria-label={`View ${p.title}`}
                className={idx === activeSlide ? 'is-active' : ''}
                onClick={() => scrollToSlide(idx)}
              />
            ))}
          </div>
        </section>

        <section id="about" className="section wrap">
          <div className="about-card glass-panel">
            <LanyardCard profile={PROFILE} />
          </div>
        </section>

        <section id="process" className="section wrap">
          <div className="section-top">
            <div>
              <span className="eyebrow mono">How We Ship</span>
              <h2>Three steps from scope to production</h2>
            </div>
          </div>
          <div className="shipping-grid">
            {SHIPPING_STEPS.map((item) => (
              <div className="shipping-card glass-panel" key={item.step}>
                <span className="ship-num mono">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <FaqAccordion />

        <section id="contact" className="section wrap">
          <MissionControlContact profile={PROFILE} />
        </section>
      </main>

      <footer className="site-footer wrap">
        <div className="footer-left">
          <strong>{PROFILE.name}</strong>
          <span className="mono">© {new Date().getFullYear()} All rights reserved.</span>
        </div>
        <div className="footer-links mono">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={PROFILE.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </div>
      </footer>

      <a
        className="floating-wa mono"
        href={PROFILE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={17} />
        <span>WhatsApp</span>
      </a>

      <nav className="mobile-dock" aria-label="Mobile quick navigation">
        <a href="#work">
          <Layers size={17} />
          <span>Work</span>
        </a>
        <a href="#process">
          <Wrench size={17} />
          <span>Process</span>
        </a>
        <a href={PROFILE.whatsappUrl} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={17} />
          <span>WhatsApp</span>
        </a>
        <a href="#contact" className="dock-cta">
          <Send size={17} />
          <span>Scope</span>
        </a>
      </nav>

      <ArchitectureDrawer project={inspected} onClose={() => setInspected(null)} />
    </div>
  );
}