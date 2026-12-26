import React from 'react';
import { Check, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getHomeProofItems, PROFILE, WHY_WORK_WITH_ME } from '../data/portfolioData';
import { handleSpotlightMove } from '../hooks/useMotion';
import { Github, Linkedin } from './BrandIcons';
import ContactCTA from './ContactCTA';
import DependencyManifest from './DependencyManifest';

export default function About() {
  const proofGroups = getHomeProofItems();

  return (
    <section className="about-page-section">
      <div className="container about-grid">
        <div className="about-main">
          <span className="section-tag">OPERATOR_PROFILE</span>
          <h1>{PROFILE.name}</h1>
          <p className="about-subtitle mono">{PROFILE.title}</p>

          <div className="about-meta mono">
            <span><MapPin size={14} /> {PROFILE.location} ({PROFILE.timezone})</span>
            <span className="about-status"><span className="pulse-dot" />{PROFILE.availability}</span>
          </div>

          <div className="about-bio">
            {PROFILE.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <DependencyManifest />

          <div className="about-principles">
            <h2>Engineering Principles</h2>
            <div className="principles-list">
              {WHY_WORK_WITH_ME.map((item) => (
                <div className="principle-item glass-card spotlight-card" key={item.title} onMouseMove={handleSpotlightMove}>
                  <span className="principle-check" aria-hidden="true"><Check size={15} /></span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-proof">
            <h2>Verifiable Systems Built</h2>
            <div className="proof-grid">
              {proofGroups.map((group) => (
                <div className="proof-card glass-card" key={group.title}>
                  <h3 className="mono">{group.title}</h3>
                  <ul>
                    {group.projects.map((project) => (
                      <li key={project.id}>
                        <strong>{project.title}</strong> — {project.summary}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link className="btn btn-secondary" to="/projects" style={{ marginTop: '1rem' }}>
              Inspect All Pipelines
            </Link>
          </div>
        </div>

        <aside className="about-sidebar">
          <div className="profile-card glass-card">
            <img src={PROFILE.photo} alt={PROFILE.name} width="1024" height="1024" />
            <h2>{PROFILE.shortName}</h2>
            <p>{PROFILE.intro}</p>

            <div className="profile-actions">
              <ContactCTA className="btn btn-primary" location="about-sidebar" label="Initialize Project" style={{ width: '100%' }} />
              <a className="btn btn-secondary" href={`mailto:${PROFILE.email}`} style={{ width: '100%' }}>
                <Mail size={15} /> Email Directly
              </a>
              {PROFILE.whatsappUrl && (
                <a
                  className="btn btn-secondary"
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ width: '100%' }}
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
              )}
            </div>

            <div className="profile-socials">
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={16} /> GitHub
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </div>
        </aside>
      </div>

      <style>{`
        .about-page-section { padding: clamp(3rem, 7vw, 5rem) 0; }
        .about-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(260px, 0.85fr); gap: 2rem; align-items: start; }
        .about-main h1 { margin: 0.65rem 0 0.35rem; font-size: clamp(2rem, 4.5vw, 3.1rem); }
        .about-subtitle { color: var(--accent-bright); font-size: 0.94rem; margin-bottom: 1rem; }
        .about-meta { display: flex; flex-wrap: wrap; gap: 0.85rem 1.4rem; margin-bottom: 1.5rem; color: var(--text-muted); font-size: 0.78rem; }
        .about-meta > span { display: inline-flex; align-items: center; gap: 0.45rem; }
        .about-status { color: #A7F3D0; }
        .about-bio { display: grid; gap: 1rem; color: var(--text-secondary); font-size: 0.96rem; line-height: 1.7; }
        .about-principles, .about-proof { margin-top: 2.25rem; }
        .about-principles h2, .about-proof h2 { margin-bottom: 1rem; font-size: 1.35rem; }
        .principles-list { display: grid; gap: 0.9rem; }
        .principle-item { display: flex; gap: 0.85rem; align-items: flex-start; padding: 1.15rem; }
        .principle-check {
          display: grid; place-items: center; flex: 0 0 28px; width: 28px; height: 28px; border-radius: 50%;
          background: rgba(16, 185, 129, 0.14); color: var(--accent-bright);
        }
        .principle-item h3 { margin: 0 0 0.25rem; font-size: 1rem; }
        .principle-item p { margin: 0; color: var(--text-muted); font-size: 0.88rem; }
        .proof-grid { display: grid; gap: 0.9rem; }
        .proof-card { padding: 1.2rem; }
        .proof-card h3 { margin: 0 0 0.6rem; color: var(--accent-bright); font-size: 0.84rem; text-transform: uppercase; letter-spacing: 0.04em; }
        .proof-card ul { margin: 0; padding-left: 1.1rem; display: grid; gap: 0.45rem; color: var(--text-secondary); font-size: 0.88rem; }
        .profile-card { position: sticky; top: 92px; padding: 1.5rem; text-align: center; }
        .profile-card img {
          display: block; width: 142px; height: 142px; margin: 0 auto 1rem; border-radius: 50%;
          object-fit: cover; border: 2px solid rgba(16, 185, 129, 0.45); background: #18181B;
        }
        .profile-card h2 { margin: 0 0 0.4rem; font-size: 1.25rem; }
        .profile-card p { margin: 0 0 1.2rem; color: var(--text-muted); font-size: 0.86rem; }
        .profile-actions { display: grid; gap: 0.65rem; }
        .profile-socials {
          display: flex; justify-content: center; gap: 1.1rem; margin-top: 1.15rem; padding-top: 1rem;
          border-top: 1px solid var(--border-subtle);
        }
        .profile-socials a { display: inline-flex; align-items: center; gap: 0.4rem; color: var(--text-secondary); font-size: 0.84rem; text-decoration: none; }
        .profile-socials a:hover { color: var(--accent-bright); }
        @media (max-width: 860px) {
          .about-grid { grid-template-columns: 1fr; }
          .profile-card { position: static; }
        }
      `}</style>
    </section>
  );
}