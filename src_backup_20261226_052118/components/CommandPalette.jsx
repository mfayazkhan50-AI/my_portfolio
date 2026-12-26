import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  CornerDownLeft,
  Cpu,
  ExternalLink,
  HelpCircle,
  Layers,
  Search,
  Terminal,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { COMMAND_QA, OS_META, PROFILE, PROJECTS } from '../data/portfolioData';

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [selectedQa, setSelectedQa] = useState(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setSelectedQa(null);
      window.setTimeout(() => inputRef.current?.focus(), 20);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const items = useMemo(() => {
    const navItems = [
      { id: 'nav-home', group: 'Navigate', label: 'Home — Runtime Overview', hint: '/', icon: Terminal, action: () => { navigate('/'); onClose(); } },
      { id: 'nav-services', group: 'Navigate', label: 'Capabilities & Modules', hint: '/services', icon: Layers, action: () => { navigate('/services'); onClose(); } },
      { id: 'nav-projects', group: 'Navigate', label: 'Systems & Architecture', hint: '/projects', icon: Cpu, action: () => { navigate('/projects'); onClose(); } },
      { id: 'nav-about', group: 'Navigate', label: 'Operator Profile (About)', hint: '/about', icon: ArrowRight, action: () => { navigate('/about'); onClose(); } },
      { id: 'nav-contact', group: 'Navigate', label: 'Initialize Project (Contact)', hint: '/contact', icon: ArrowRight, action: () => { navigate('/contact'); onClose(); } }
    ];

    const projectItems = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Inspect System Pipeline',
      label: `${project.title} — ${project.metric}`,
      hint: project.moduleId,
      keywords: `${project.category} ${project.stack.join(' ')} ${project.tags.join(' ')}`,
      icon: Cpu,
      action: () => {
        navigate(`/projects?inspect=${project.id}`);
        onClose();
      }
    }));

    const quickActions = [
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: copied ? `Copied: ${PROFILE.email}` : `Copy Email (${PROFILE.email})`,
        hint: 'clipboard',
        icon: copied ? Check : Copy,
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2200);
        }
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        label: 'Open GitHub Repositories',
        hint: 'external',
        icon: ExternalLink,
        action: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        }
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'external',
        icon: ExternalLink,
        action: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        }
      }
    ];

    const qaItems = COMMAND_QA.map((qa) => ({
      id: qa.id,
      group: 'Ask FayazOS (Instant Answers)',
      label: qa.question,
      hint: 'Q&A',
      keywords: qa.answer,
      icon: HelpCircle,
      action: () => setSelectedQa(qa)
    }));

    const all = [...navItems, ...projectItems, ...quickActions, ...qaItems];
    const q = query.trim().toLowerCase();
    if (!q) return all;

    return all.filter((item) => {
      const haystack = `${item.label} ${item.group} ${item.hint || ''} ${item.keywords || ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [copied, navigate, onClose, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (selectedQa) {
          setSelectedQa(null);
        } else {
          onClose();
        }
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
      } else if (event.key === 'Enter' && items[activeIndex]) {
        event.preventDefault();
        items[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, isOpen, items, onClose, selectedQa]);

  if (!isOpen) return null;

  const grouped = items.reduce((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  let flatCursor = -1;

  return (
    <div className="cmd-backdrop" role="dialog" aria-modal="true" aria-label="FayazOS Command Palette" onClick={onClose}>
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={17} className="cmd-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedQa(null);
            }}
            placeholder="Type a command, project, stack, or question..."
            aria-label="Search commands"
          />
          <button type="button" className="cmd-close" onClick={onClose} aria-label="Close command palette">
            <X size={16} />
          </button>
        </div>

        {selectedQa && (
          <div className="cmd-qa-answer">
            <div className="cmd-qa-head">
              <span className="mono">FAYAZ.OS // RESPONSE</span>
              <button type="button" onClick={() => setSelectedQa(null)}>Clear</button>
            </div>
            <strong>{selectedQa.question}</strong>
            <p>{selectedQa.answer}</p>
            <button
              type="button"
              className="btn btn-primary cmd-qa-cta"
              onClick={() => {
                navigate('/contact');
                onClose();
              }}
            >
              Start a Scoped Inquiry <ArrowRight size={15} />
            </button>
          </div>
        )}

        <div className="cmd-results">
          {items.length === 0 ? (
            <div className="cmd-empty">
              <p>No matching command for &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  navigate('/contact');
                  onClose();
                }}
              >
                Ask Fayaz Directly <ArrowRight size={15} />
              </button>
            </div>
          ) : (
            Object.entries(grouped).map(([groupName, groupItems]) => (
              <div className="cmd-group" key={groupName}>
                <div className="cmd-group-title">{groupName}</div>
                {groupItems.map((item) => {
                  flatCursor += 1;
                  const idx = flatCursor;
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      className={`cmd-item ${isActive ? 'active' : ''}`}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                    >
                      <span className="cmd-item-left">
                        <Icon size={15} />
                        <span>{item.label}</span>
                      </span>
                      <span className="cmd-item-hint">{item.hint}</span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="cmd-footer">
          <span>{OS_META.name} {OS_META.version}</span>
          <div className="cmd-keys">
            <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
            <span><kbd><CornerDownLeft size={11} /></kbd> run</span>
            <span><kbd>ESC</kbd> close</span>
          </div>
        </div>
      </div>

      <style>{`
        .cmd-backdrop {
          position: fixed; inset: 0; z-index: 120; display: grid; place-items: start center;
          padding: min(12vh, 96px) 1rem 1.5rem;
          background: rgba(5, 5, 7, 0.78); backdrop-filter: blur(10px);
          animation: cmdFade 0.18s var(--ease-out-expo);
        }
        @keyframes cmdFade { from { opacity: 0; } to { opacity: 1; } }
        .cmd-modal {
          width: min(640px, 100%); overflow: hidden; border-radius: 14px;
          border: 1px solid rgba(16, 185, 129, 0.28);
          background: #111114;
          box-shadow: 0 24px 80px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255,255,255,0.04) inset;
          animation: cmdPop 0.22s var(--ease-out-expo);
        }
        @keyframes cmdPop { from { opacity: 0; transform: translateY(-8px) scale(0.985); } to { opacity: 1; transform: none; } }
        .cmd-input-row {
          display: flex; align-items: center; gap: 0.75rem; padding: 0.9rem 1rem;
          border-bottom: 1px solid var(--border-subtle);
        }
        .cmd-search-icon { color: var(--accent-bright); flex: 0 0 auto; }
        .cmd-input-row input {
          flex: 1; border: 0; background: transparent; color: var(--text-main);
          font: 0.95rem var(--font-body); outline: none;
        }
        .cmd-input-row input::placeholder { color: var(--text-dim); }
        .cmd-close {
          display: grid; place-items: center; width: 28px; height: 28px; border-radius: 6px;
          border: 1px solid var(--border-subtle); background: rgba(255,255,255,0.03);
          color: var(--text-muted); cursor: pointer;
        }
        .cmd-close:hover { color: var(--text-main); border-color: var(--border-strong); }
        .cmd-qa-answer {
          padding: 1rem 1.1rem; border-bottom: 1px solid var(--border-subtle);
          background: rgba(16, 185, 129, 0.06);
        }
        .cmd-qa-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem; font-size: 0.7rem; color: var(--accent-bright); }
        .cmd-qa-head button { border: 0; background: none; color: var(--text-muted); font: 0.75rem var(--font-mono); cursor: pointer; }
        .cmd-qa-head button:hover { color: var(--text-main); }
        .cmd-qa-answer strong { display: block; margin-bottom: 0.35rem; font-size: 0.92rem; }
        .cmd-qa-answer p { margin: 0 0 0.85rem; color: var(--text-secondary); font-size: 0.86rem; line-height: 1.55; }
        .cmd-qa-cta { padding: 0.48rem 0.85rem; font-size: 0.8rem; }
        .cmd-results { max-height: min(52vh, 380px); overflow-y: auto; padding: 0.5rem; }
        .cmd-group { margin-bottom: 0.55rem; }
        .cmd-group-title {
          padding: 0.35rem 0.65rem; font: 500 0.68rem var(--font-mono);
          text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-dim);
        }
        .cmd-item {
          display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;
          width: 100%; padding: 0.62rem 0.7rem; border: 1px solid transparent; border-radius: 8px;
          background: transparent; color: var(--text-secondary); text-align: left;
          font: 0.86rem var(--font-body); cursor: pointer; transition: all 0.14s ease;
        }
        .cmd-item.active {
          background: rgba(16, 185, 129, 0.1); border-color: rgba(16, 185, 129, 0.28); color: var(--text-main);
        }
        .cmd-item-left { display: flex; align-items: center; gap: 0.65rem; min-width: 0; }
        .cmd-item-left svg { color: var(--accent-bright); flex: 0 0 auto; }
        .cmd-item-hint {
          flex: 0 0 auto; font: 0.72rem var(--font-mono); color: var(--text-dim);
        }
        .cmd-item.active .cmd-item-hint { color: #A7F3D0; }
        .cmd-empty { padding: 2rem 1rem; text-align: center; color: var(--text-muted); font-size: 0.88rem; }
        .cmd-footer {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem;
          padding: 0.65rem 1rem; border-top: 1px solid var(--border-subtle);
          background: rgba(9, 9, 11, 0.85); color: var(--text-dim); font: 0.72rem var(--font-mono);
        }
        .cmd-keys { display: flex; align-items: center; gap: 0.85rem; }
        .cmd-keys span { display: inline-flex; align-items: center; gap: 0.3rem; }
        .cmd-keys kbd {
          display: inline-flex; align-items: center; justify-content: center; min-width: 20px; height: 20px;
          padding: 0 0.3rem; border-radius: 4px; border: 1px solid var(--border-strong);
          background: #18181B; color: var(--text-secondary); font: 0.68rem var(--font-mono);
        }
      `}</style>
    </div>
  );
}