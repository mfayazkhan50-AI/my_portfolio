import React, { useEffect, useState } from 'react';
import { Command, Menu, Terminal, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { PROFILE } from '../data/portfolioData';
import ContactCTA from './ContactCTA';

const links = [
  { to: '/projects', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' }
];

export default function Navbar({ onOpenPalette }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => { setMobileMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const renderLinks = () => links.map(({ to, label }) => (
    <NavLink
      className={({ isActive }) => (isActive ? 'active' : '')}
      key={to}
      to={to}
      onClick={() => setMobileMenuOpen(false)}
    >
      {label}
    </NavLink>
  ));

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link className="site-brand" to="/" aria-label={PROFILE.name}>
          <span className="site-brand-icon" aria-hidden="true"><Terminal size={17} /></span>
          <span className="site-brand-name">{PROFILE.shortName}</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {renderLinks()}

          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenPalette}
            aria-label="Open quick search"
            title="Quick Search (Ctrl+K)"
          >
            <Command size={13} />
            <span>K</span>
          </button>

          <ContactCTA className="btn btn-primary nav-cta" location="navigation" label="Scope Your Project" />
        </nav>

        <div className="mobile-controls">
          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenPalette}
            aria-label="Open quick search"
          >
            <Command size={14} />
            <span>K</span>
          </button>
          <button
            type="button"
            className="mobile-toggle"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
          {renderLinks()}
          <ContactCTA className="btn btn-primary" location="mobile-navigation" label="Scope Your Project" />
        </nav>
      )}

      <style>{`
        .site-header {
          position: sticky; top: 0; z-index: 60;
          border-bottom: 1px solid var(--border-subtle);
          background: rgba(10, 13, 18, 0.88);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }
        .site-header-inner { display: flex; align-items: center; justify-content: space-between; min-height: 68px; gap: 1rem; }
        .site-brand { display: flex; align-items: center; gap: 0.65rem; color: var(--text-main); text-decoration: none; }
        .site-brand-icon {
          display: grid; flex: 0 0 36px; place-items: center; width: 36px; height: 36px;
          border: 1px solid rgba(16, 185, 129, 0.35); border-radius: 10px;
          background: rgba(16, 185, 129, 0.12); color: var(--accent-bright);
        }
        .site-brand-name { font: 700 1rem var(--font-heading); letter-spacing: -0.02em; }
        .desktop-nav { display: flex; align-items: center; gap: 1.4rem; }
        .desktop-nav > a:not(.btn) {
          position: relative; color: var(--text-secondary); font: 500 0.88rem var(--font-body);
          text-decoration: none; padding: 0.35rem 0.1rem; transition: color 0.2s ease;
        }
        .desktop-nav > a:not(.btn):hover,
        .desktop-nav > a:not(.btn).active { color: var(--text-main); }
        .desktop-nav > a:not(.btn).active::after {
          content: ''; position: absolute; left: 0; right: 0; bottom: -2px; height: 2px;
          border-radius: 999px; background: var(--accent-emerald);
        }
        .cmd-trigger {
          display: inline-flex; align-items: center; gap: 0.25rem; padding: 0.4rem 0.62rem;
          border-radius: 8px; border: 1px solid var(--border-strong);
          background: rgba(248, 250, 252, 0.04); color: var(--text-main);
          font: 500 0.74rem var(--font-mono); cursor: pointer;
          transition: all 0.2s var(--ease-out-expo);
        }
        .cmd-trigger:hover { border-color: var(--border-emerald); color: var(--accent-bright); background: rgba(16, 185, 129, 0.09); }
        .nav-cta { padding: 0.54rem 0.96rem; font-size: 0.84rem; white-space: nowrap; }
        .mobile-controls { display: none; align-items: center; gap: 0.5rem; }
        .mobile-toggle {
          display: flex; padding: 0.45rem; border: 1px solid var(--border-strong); border-radius: 8px;
          background: rgba(248, 250, 252, 0.04); color: var(--text-main); cursor: pointer;
        }
        .mobile-nav { display: none; }
        @media (max-width: 780px) {
          .desktop-nav { display: none; }
          .mobile-controls { display: flex; }
          .mobile-nav {
            position: absolute; top: 100%; right: 0; left: 0; display: flex; max-height: calc(100dvh - 68px);
            flex-direction: column; gap: 0.35rem; overflow-y: auto; padding: 1rem 1.25rem 1.25rem;
            border-bottom: 1px solid var(--border-subtle); background: rgba(10, 13, 18, 0.98);
          }
          .mobile-nav > a:not(.btn) {
            padding: 0.75rem 0.4rem; color: var(--text-secondary); font-size: 0.95rem; text-decoration: none;
            border-bottom: 1px solid rgba(255,255,255,0.05);
          }
          .mobile-nav > a:not(.btn).active { color: var(--accent-bright); }
          .mobile-nav .btn { margin-top: 0.65rem; }
        }
      `}</style>
    </header>
  );
}