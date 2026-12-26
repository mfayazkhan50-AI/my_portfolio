import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Clock, Copy, ExternalLink, MessageCircle, Send } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { FORM_ENDPOINT } from '../data/portfolio';

const SCOPE_OPTIONS = [
  'AI Agent',
  'RAG System',
  'FastAPI Backend',
  'Full-Stack MVP'
];

function formatPktTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(new Date());
  } catch {
    return 'PKT';
  }
}

export default function MissionControlContact({ profile }) {
  const [selectedScopes, setSelectedScopes] = useState(['AI Agent']);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [burst, setBurst] = useState(false);
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const [pktTime, setPktTime] = useState(formatPktTime);

  useEffect(() => {
    const timer = setInterval(() => setPktTime(formatPktTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleScope = (scope) => {
    setSelectedScopes((prev) => {
      if (prev.includes(scope)) {
        return prev.length > 1 ? prev.filter((item) => item !== scope) : prev;
      }
      return [...prev, scope];
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setBurst(true);
      setTimeout(() => setBurst(false), 750);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const scopeLabel = selectedScopes.join(', ');
    const payload = {
      name,
      email,
      scopes: selectedScopes,
      scopeLabel,
      message: notes,
      source: 'portfolio-mission-control'
    };

    if (FORM_ENDPOINT) {
      setStatus({ state: 'submitting', message: 'Sending brief...' });
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error('Request failed');
        setName('');
        setEmail('');
        setNotes('');
        setStatus({ state: 'sent', message: "Brief Received — I'll reply within 4 hours." });
      } catch {
        setStatus({
          state: 'error',
          message: 'Direct send failed. Use WhatsApp or the mailto fallback below.'
        });
      }
      return;
    }

    // Async confirmation state for preview testing; configure VITE_FORM_ENDPOINT for live inbox delivery
    await new Promise((r) => setTimeout(r, 350));
    setName('');
    setEmail('');
    setNotes('');
    setStatus({
      state: 'sent',
      message: "Brief Received — I'll reply within 4 hours. (Set VITE_FORM_ENDPOINT for Formspree/Web3Forms routing.)"
    });
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `[AI Scope] ${selectedScopes.join(', ')}`
  )}`;

  return (
    <div className="mc-hub glass-panel">
      <div className="mc-left">
        <span className="eyebrow mono">Mission Control Hub</span>
        <h2>Scope a high-reliability AI system</h2>
        <p className="summary">
          Direct engineering engagements for founders and SaaS teams. Chat on WhatsApp, copy my email, or submit a brief.
        </p>

        <div className="mc-telemetry mono">
          <div className="telemetry-chip">
            <Clock size={14} />
            <span>ISB-PKT {pktTime}</span>
          </div>
          <div className="telemetry-chip">{profile.overlap}</div>
        </div>

        <div className="mc-actions-row mc-mobile-priority">
          <a
            className="whatsapp-btn"
            href={profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} />
            <span>WhatsApp {profile.whatsapp}</span>
          </a>

          <button
            type="button"
            className={`copy-btn ${copied ? 'is-copied' : ''} ${burst ? 'is-burst' : ''}`}
            onClick={copyEmail}
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
            <span>{copied ? 'Copied to clipboard' : profile.email}</span>
          </button>
        </div>

        {profile.fiverr && (
          <a className="fiverr-quiet-link mono" href={profile.fiverr} target="_blank" rel="noopener noreferrer">
            Fixed-scope Fiverr listing <ExternalLink size={13} />
          </a>
        )}
      </div>

      <form className="mc-form" onSubmit={handleSubmit}>
        <div className="scope-label mono">SELECT SCOPE</div>
        <div className="scope-pills" role="group" aria-label="Project scope">
          {SCOPE_OPTIONS.map((scope) => {
            const active = selectedScopes.includes(scope);
            return (
              <button
                key={scope}
                type="button"
                className={`scope-pill ${active ? 'is-active' : ''}`}
                onClick={() => toggleScope(scope)}
              >
                {scope}
              </button>
            );
          })}
        </div>

        <div className="mc-inputs">
          <input
            type="text"
            required
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            required
            placeholder="Work email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <textarea
          rows="3"
          required
          placeholder="Target workflow, APIs/documents, timeline, and acceptance criteria..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        {status.message && (
          <p className={`mc-status mono is-${status.state}`} role="status">
            {status.message}
          </p>
        )}

        <div className="mc-submit-row">
          <MagneticButton type="submit" className="btn-primary-glow">
            <Send size={15} />
            {status.state === 'submitting' ? 'Sending Brief...' : 'Launch Project Brief'}
          </MagneticButton>
          <a className="mc-direct-link mono" href={mailtoHref}>
            mailto fallback <ArrowUpRight size={14} />
          </a>
        </div>
      </form>
    </div>
  );
}