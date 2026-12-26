import React, { useEffect, useState } from 'react';
import { Command, Mail, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OS_META, PROFILE } from '../data/portfolioData';
import { Github, Linkedin } from './BrandIcons';

function formatPktTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(new Date());
  } catch {
    return 'PKT';
  }
}

export default function Footer({ onOpenPalette }) {
  const year = new Date().getFullYear();
  const [pktTime, setPktTime] = useState(formatPktTime);

  useEffect(() => {
    const timer = window.setInterval(() => setPktTime(formatPktTime()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link className="footer-logo" to="/">
            <span className="footer-logo-icon" aria-hidden="true"><Terminal size={15} /></span>
            <span>{PROFILE.shortName}</span>
          </Link>
          <p>{PROFILE.intro}</p>
          <div className="footer-meta mono">
            <span className="pulse-dot" />
            <span>{OS_META.node} {pktTime} · {PROFILE.timezoneOverlap}</span>
          </div>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="footer-right">
          <div className="footer-socials">
            <a href={`mailto:${PROFILE.email}`} aria-label="Email"><Mail size={17} /></a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17} /></a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          </div>
          {onOpenPalette && (
            <button type="button" className="footer-cmd-btn" onClick={onOpenPalette}>
              <Command size={13} /> Quick Search (Ctrl+K)
            </button>
          )}
        </div>
      </div>

      <div className="container footer-bottom">
        <span>{PROFILE.location} · {OS_META.runtime}</span>
        <span>© {year} {PROFILE.name}</span>
      </div>

      <style>{`
        .site-footer {
          margin-top: auto; border-top: 1px solid var(--border-subtle);
          background: rgba(10, 13, 18, 0.96); padding: 3rem 0 1.65rem;
        }
        .footer-inner {
          display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between;
          gap: 1.75rem 2rem; padding-bottom: 2rem;
        }
        .footer-brand { max-width: 420px; }
        .footer-logo {
          display: inline-flex; align-items: center; gap: 0.55rem;
          color: var(--text-main); font-weight: 700; font-size: 0.98rem; text-decoration: none;
        }
        .footer-logo-icon {
          display: grid; place-items: center; width: 30px; height: 30px; border-radius: 8px;
          border: 1px solid rgba(16, 185, 129, 0.35); background: rgba(16, 185, 129, 0.12);
          color: var(--accent-bright);
        }
        .footer-brand p { margin: 0.7rem 0 0.75rem; color: var(--text-muted); font-size: 0.86rem; line-height: 1.6; }
        .footer-meta { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.74rem; color: #A7F3D0; }
        .footer-links { display: flex; flex-wrap: wrap; gap: 0.85rem 1.35rem; padding-top: 0.25rem; }
        .footer-links a { color: var(--text-secondary); font-size: 0.86rem; text-decoration: none; transition: color 0.2s ease; }
        .footer-links a:hover { color: var(--accent-bright); }
        .footer-right { display: flex; flex-direction: column; align-items: flex-end; gap: 0.75rem; }
        .footer-socials { display: flex; gap: 0.55rem; }
        .footer-socials a {
          display: grid; place-items: center; width: 36px; height: 36px; border-radius: 9px;
          border: 1px solid var(--border-subtle); background: rgba(248, 250, 252, 0.03);
          color: var(--text-secondary); transition: all 0.2s var(--ease-out-expo);
        }
        .footer-socials a:hover { border-color: var(--border-emerald); color: var(--accent-bright); transform: translateY(-1px); }
        .footer-cmd-btn {
          display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.42rem 0.72rem;
          border-radius: 8px; border: 1px solid var(--border-subtle); background: rgba(248, 250, 252, 0.03);
          color: var(--text-secondary); font: 500 0.74rem var(--font-mono); cursor: pointer;
          transition: all 0.2s ease;
        }
        .footer-cmd-btn:hover { border-color: var(--border-emerald); color: var(--accent-bright); }
        .footer-bottom {
          display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem;
          padding-top: 1.25rem; border-top: 1px solid rgba(255, 255, 255, 0.06);
          color: var(--text-dim); font: 0.74rem var(--font-mono);
        }
        @media (max-width: 720px) { .footer-right { align-items: flex-start; } }
      `}</style>
    </footer>
  );
}