import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Mail, MapPin, MessageCircle, Send, Terminal } from 'lucide-react';
import { BOOKING_URL, CONTACT_OPTIONS, FORM_ENDPOINT, OS_META, PROFILE } from '../data/portfolioData';
import { Github, Linkedin } from './BrandIcons';

const initialForm = {
  name: '',
  email: '',
  projectType: CONTACT_OPTIONS.projectTypes[0],
  budget: CONTACT_OPTIONS.budgets[4],
  timeline: CONTACT_OPTIONS.timelines[1],
  message: ''
};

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

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);
  const [pktTime, setPktTime] = useState(formatPktTime);

  useEffect(() => {
    const timer = window.setInterval(() => setPktTime(formatPktTime()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    if (FORM_ENDPOINT) {
      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData)
        });
        if (!response.ok) throw new Error('Submission failed');
        setFormData(initialForm);
        setStatus({ type: 'success', text: 'Brief received. I will respond within 24 hours with technical feedback.' });
      } catch {
        setStatus({ type: 'error', text: `Submission failed. Please email me directly at ${PROFILE.email}.` });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const subject = encodeURIComponent(`[Project Brief] ${formData.projectType} - ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\nBudget: ${formData.budget}\nTimeline: ${formData.timeline}\n\nProject Details:\n${formData.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitting(false);
    setStatus({
      type: 'success',
      text: `Your email client should open with a prefilled draft to ${PROFILE.email}. If not, copy the address on the right.`
    });
  };

  return (
    <main className="contact-page-section">
      <div className="container">
        <div className="contact-header">
          <span className="section-tag">2-MINUTE BRIEF</span>
          <h1>Scope your Python AI system</h1>
          <p>
            Share your workflow, existing tools, and target outcome. I reply within 24 hours with honest feasibility feedback.
          </p>
          <div className="contact-overlap-banner mono">
            <Clock size={15} />
            <span>{PROFILE.timezoneOverlap} · Local {OS_META.node} {pktTime}</span>
          </div>
        </div>

        <div className="contact-grid">
          <form className="contact-form glass-card" onSubmit={handleSubmit}>
            <div className="form-os-bar mono">
              <span><Terminal size={13} /> project-brief</span>
              <span>DIRECT TO ENGINEER</span>
            </div>

            <div className="form-row">
              <label>
                <span>Your Name *</span>
                <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Alex Rivera" />
              </label>

              <label>
                <span>Work Email *</span>
                <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="alex@company.com" />
              </label>
            </div>

            <div className="form-row three-col">
              <label>
                <span>Project Type</span>
                <select name="projectType" value={formData.projectType} onChange={handleChange}>
                  {CONTACT_OPTIONS.projectTypes.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>

              <label>
                <span>Budget Range</span>
                <select name="budget" value={formData.budget} onChange={handleChange}>
                  {CONTACT_OPTIONS.budgets.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>

              <label>
                <span>Timeline</span>
                <select name="timeline" value={formData.timeline} onChange={handleChange}>
                  {CONTACT_OPTIONS.timelines.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>
            </div>

            <label>
              <span>Workflow &amp; Technical Context *</span>
              <textarea
                name="message"
                rows="5"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe the workflow you want to automate, APIs/documents involved, and what reliable output looks like..."
              />
            </label>

            {status.text && (
              <div className={`form-status ${status.type}`} role="status">
                {status.type === 'success' && <CheckCircle2 size={17} />}
                <span>{status.text}</span>
              </div>
            )}

            <button className="btn btn-primary" type="submit" disabled={submitting}>
              <Send size={15} />
              {submitting ? 'Sending...' : FORM_ENDPOINT ? 'Submit Project Brief' : 'Open Prefilled Email'}
            </button>
          </form>

          <aside className="contact-sidebar">
            <div className="contact-info-card glass-card">
              <h2>Direct Channels</h2>
              <p>Prefer reaching out directly? Message me on any channel below.</p>

              <div className="channel-list">
                <a className="channel-item" href={`mailto:${PROFILE.email}`}>
                  <Mail size={17} />
                  <div><strong>Email</strong><span>{PROFILE.email}</span></div>
                </a>

                <a className="channel-item" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={17} />
                  <div><strong>LinkedIn</strong><span>linkedin.com/in/mfayazkhan-ai</span></div>
                </a>

                <a className="channel-item" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  <Github size={17} />
                  <div><strong>GitHub</strong><span>github.com/mfayazkhan50-AI</span></div>
                </a>

                {PROFILE.whatsappUrl && (
                  <a className="channel-item" href={PROFILE.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={17} />
                    <div><strong>WhatsApp</strong><span>Direct message</span></div>
                  </a>
                )}
              </div>

              <div className="contact-location mono">
                <MapPin size={14} />
                <span>{PROFILE.location} · {PROFILE.timezone}</span>
              </div>
            </div>

            {BOOKING_URL && (
              <div className="contact-info-card glass-card" id="book">
                <h2><Calendar size={17} /> Book a 15-Min Call</h2>
                <p>Pick a time directly on my calendar to walk through your architecture.</p>
                <a className="btn btn-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ width: '100%' }}>
                  Open Booking Calendar
                </a>
              </div>
            )}
          </aside>
        </div>
      </div>

      <style>{`
        .contact-page-section { padding: clamp(3.5rem, 7vw, 5.5rem) 0; }
        .contact-header { max-width: 720px; margin-bottom: 2.25rem; }
        .contact-header h1 { margin: 0.6rem 0 0.65rem; font-size: clamp(2rem, 4.5vw, 3rem); }
        .contact-header p { margin: 0; color: var(--text-muted); font-size: 0.98rem; }
        .contact-overlap-banner {
          display: inline-flex; align-items: center; gap: 0.5rem; margin-top: 1rem;
          padding: 0.45rem 0.85rem; border-radius: 9px;
          background: rgba(16, 185, 129, 0.09); border: 1px solid rgba(16, 185, 129, 0.28);
          color: #A7F3D0; font-size: 0.78rem;
        }
        .contact-grid { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(260px, 0.95fr); gap: 1.65rem; align-items: start; }
        .contact-form { display: grid; gap: 1.15rem; padding: 1.6rem; }
        .form-os-bar {
          display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;
          padding-bottom: 0.85rem; border-bottom: 1px solid var(--border-subtle);
          font-size: 0.72rem; color: var(--text-dim);
        }
        .form-os-bar span:first-child { display: inline-flex; align-items: center; gap: 0.4rem; color: var(--accent-bright); }
        .form-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
        .form-row.three-col { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .contact-form label { display: grid; gap: 0.42rem; }
        .contact-form label > span { font-size: 0.8rem; font-weight: 500; color: var(--text-secondary); }
        .contact-form input, .contact-form select, .contact-form textarea {
          width: 100%; padding: 0.74rem 0.88rem; border-radius: 10px; border: 1px solid var(--border-subtle);
          background: rgba(10, 13, 18, 0.78); color: var(--text-main); font: 0.9rem var(--font-body);
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .contact-form input:focus, .contact-form select:focus, .contact-form textarea:focus {
          outline: none; border-color: rgba(16, 185, 129, 0.55); box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.14);
        }
        .contact-form textarea { resize: vertical; min-height: 120px; }
        .form-status { display: flex; align-items: flex-start; gap: 0.55rem; padding: 0.85rem 1rem; border-radius: 10px; font-size: 0.85rem; }
        .form-status.success { background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.35); color: #A7F3D0; }
        .form-status.error { background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.35); color: #FECACA; }
        .contact-sidebar { display: grid; gap: 1.25rem; }
        .contact-info-card { padding: 1.55rem; }
        .contact-info-card h2 { display: flex; align-items: center; gap: 0.5rem; margin: 0 0 0.45rem; font-size: 1.2rem; }
        .contact-info-card > p { margin: 0 0 1.15rem; color: var(--text-muted); font-size: 0.87rem; }
        .channel-list { display: grid; gap: 0.7rem; }
        .channel-item {
          display: flex; align-items: center; gap: 0.85rem; padding: 0.82rem 0.92rem; border-radius: 10px;
          border: 1px solid var(--border-subtle); background: rgba(248, 250, 252, 0.025);
          color: var(--text-main); text-decoration: none; transition: border-color 0.2s ease;
        }
        .channel-item:hover { border-color: var(--border-emerald); }
        .channel-item svg { color: var(--accent-bright); flex: 0 0 auto; }
        .channel-item strong { display: block; font-size: 0.85rem; }
        .channel-item span { display: block; font-size: 0.77rem; color: var(--text-muted); word-break: break-all; }
        .contact-location {
          display: flex; align-items: center; gap: 0.45rem; margin-top: 1.2rem; padding-top: 1rem;
          border-top: 1px solid var(--border-subtle); color: var(--text-muted); font-size: 0.76rem;
        }
        @media (max-width: 860px) {
          .contact-grid { grid-template-columns: 1fr; }
          .form-row, .form-row.three-col { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}