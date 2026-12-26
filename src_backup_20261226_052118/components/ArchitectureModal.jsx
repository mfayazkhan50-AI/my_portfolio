import React, { useEffect, useState } from 'react';
import { ArrowRight, Cpu, ExternalLink, Layers, X } from 'lucide-react';
import { Github } from './BrandIcons';

export default function ArchitectureModal({ project, onClose }) {
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);

  useEffect(() => {
    setActiveNodeIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project || !project.architecture) return null;

  const nodes = project.architecture.nodes || [];
  const activeNode = nodes[activeNodeIndex] || nodes[0];

  return (
    <div
      className="arch-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} system architecture`}
      onClick={onClose}
    >
      <div className="arch-modal os-card" onClick={(e) => e.stopPropagation()}>
        <div className="arch-topbar">
          <div className="arch-title-wrap">
            <span className="arch-module mono">{project.moduleId}</span>
            <span className="arch-status mono">{project.status}</span>
          </div>
          <button type="button" className="arch-close" onClick={onClose} aria-label="Close architecture inspector">
            <X size={17} />
          </button>
        </div>

        <div className="arch-body">
          <div className="arch-header">
            <h2>{project.title}</h2>
            <p>{project.architecture.overview}</p>
          </div>

          <div className="arch-pipeline-label mono">
            <Layers size={13} /> Click any pipeline node to inspect engineering decisions
          </div>

          <div className="arch-pipeline" role="tablist" aria-label="Architecture nodes">
            {nodes.map((node, index) => (
              <React.Fragment key={node.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={index === activeNodeIndex}
                  className={`arch-node ${index === activeNodeIndex ? 'active' : ''}`}
                  onClick={() => setActiveNodeIndex(index)}
                >
                  <span className="arch-node-step mono">0{index + 1}</span>
                  <strong>{node.label}</strong>
                  <span className="arch-node-tech mono">{node.tech}</span>
                </button>
                {index < nodes.length - 1 && (
                  <span className="arch-arrow" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {activeNode && (
            <div className="arch-inspector">
              <div className="arch-inspector-head">
                <span className="mono arch-role">
                  <Cpu size={13} /> {activeNode.role}
                </span>
                <span className="mono arch-tech-pill">{activeNode.tech}</span>
              </div>
              <h3>{activeNode.label}</h3>
              <p>{activeNode.detail}</p>
            </div>
          )}

          <div className="arch-summary-grid">
            <div className="arch-summary-box">
              <span className="mono">PROBLEM_SPACE</span>
              <p>{project.problem}</p>
            </div>
            <div className="arch-summary-box">
              <span className="mono">SYSTEM_SOLUTION</span>
              <p>{project.solution}</p>
            </div>
          </div>

          <div className="arch-stack">
            {project.stack.map((tech) => (
              <span className="arch-chip mono" key={tech}>{tech}</span>
            ))}
          </div>
        </div>

        <div className="arch-footer">
          <div className="arch-links">
            {project.demoUrl && (
              <a className="btn btn-primary" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                Watch Demo <ExternalLink size={15} />
              </a>
            )}
            {project.repoUrl && (
              <a className="btn btn-secondary" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                <Github size={15} /> View Source
              </a>
            )}
          </div>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>
      </div>

      <style>{`
        .arch-backdrop {
          position: fixed; inset: 0; z-index: 110; display: grid; place-items: center;
          padding: 1.25rem; background: rgba(5, 5, 7, 0.82); backdrop-filter: blur(10px);
          animation: archFade 0.18s var(--ease-out-expo);
        }
        @keyframes archFade { from { opacity: 0; } to { opacity: 1; } }
        .arch-modal {
          width: min(820px, 100%); max-height: min(90dvh, 780px); display: flex; flex-direction: column;
          overflow: hidden; border-color: rgba(16, 185, 129, 0.3); background: #111114;
          box-shadow: 0 28px 80px rgba(0, 0, 0, 0.85);
          animation: archPop 0.24s var(--ease-out-expo);
        }
        @keyframes archPop { from { opacity: 0; transform: translateY(10px) scale(0.985); } to { opacity: 1; transform: none; } }
        .arch-topbar {
          display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;
          padding: 0.85rem 1.2rem; border-bottom: 1px solid var(--border-subtle);
          background: rgba(255, 255, 255, 0.02);
        }
        .arch-title-wrap { display: flex; flex-wrap: wrap; align-items: center; gap: 0.55rem; }
        .arch-module { font-size: 0.76rem; color: var(--accent-bright); font-weight: 600; }
        .arch-status {
          padding: 0.14rem 0.5rem; border-radius: 999px; font-size: 0.66rem;
          background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.28); color: #A7F3D0;
        }
        .arch-close {
          display: grid; place-items: center; width: 32px; height: 32px; border-radius: 8px;
          border: 1px solid var(--border-subtle); background: rgba(255,255,255,0.03);
          color: var(--text-muted); cursor: pointer;
        }
        .arch-close:hover { color: var(--text-main); border-color: var(--border-strong); }

        .arch-body { padding: 1.35rem 1.35rem 1.15rem; overflow-y: auto; display: grid; gap: 1.15rem; }
        .arch-header h2 { margin: 0 0 0.4rem; font-size: clamp(1.35rem, 3vw, 1.8rem); }
        .arch-header p { margin: 0; color: var(--text-secondary); font-size: 0.92rem; }
        .arch-pipeline-label {
          display: inline-flex; align-items: center; gap: 0.45rem;
          font-size: 0.72rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.06em;
        }
        .arch-pipeline {
          display: flex; align-items: center; gap: 0.45rem; overflow-x: auto; padding-bottom: 0.25rem;
        }
        .arch-node {
          flex: 1 1 140px; min-width: 132px; padding: 0.75rem 0.8rem; border-radius: 10px; text-align: left;
          border: 1px solid var(--border-subtle); background: rgba(24, 24, 27, 0.8);
          color: var(--text-main); cursor: pointer; display: flex; flex-direction: column; gap: 0.22rem;
          transition: all 0.22s var(--ease-out-expo);
        }
        .arch-node:hover { border-color: var(--border-strong); transform: translateY(-1px); }
        .arch-node.active {
          border-color: var(--accent-emerald); background: rgba(16, 185, 129, 0.12);
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.14);
        }
        .arch-node-step { font-size: 0.65rem; color: var(--accent-bright); }
        .arch-node strong { font-size: 0.86rem; font-weight: 600; }
        .arch-node-tech { font-size: 0.68rem; color: var(--text-muted); }
        .arch-arrow { color: var(--text-dim); flex: 0 0 auto; display: grid; place-items: center; }

        .arch-inspector {
          padding: 1.05rem 1.15rem; border-radius: 12px;
          border: 1px solid rgba(16, 185, 129, 0.28); background: rgba(16, 185, 129, 0.055);
        }
        .arch-inspector-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.45rem; }
        .arch-role { display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.72rem; color: var(--accent-bright); }
        .arch-tech-pill {
          padding: 0.16rem 0.5rem; border-radius: 6px; font-size: 0.7rem;
          background: rgba(9, 9, 11, 0.65); border: 1px solid var(--border-subtle); color: var(--text-secondary);
        }
        .arch-inspector h3 { margin: 0 0 0.35rem; font-size: 1.05rem; }
        .arch-inspector p { margin: 0; color: var(--text-secondary); font-size: 0.88rem; line-height: 1.6; }

        .arch-summary-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.85rem; }
        .arch-summary-box {
          padding: 0.9rem 1rem; border-radius: 10px;
          border: 1px solid var(--border-subtle); background: rgba(255, 255, 255, 0.02);
        }
        .arch-summary-box span { display: block; margin-bottom: 0.35rem; font-size: 0.68rem; color: var(--text-dim); letter-spacing: 0.06em; }
        .arch-summary-box p { margin: 0; color: var(--text-secondary); font-size: 0.84rem; line-height: 1.55; }

        .arch-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; }
        .arch-chip {
          padding: 0.2rem 0.52rem; border-radius: 6px; font-size: 0.71rem;
          background: rgba(255, 255, 255, 0.035); border: 1px solid var(--border-subtle); color: #A7F3D0;
        }

        .arch-footer {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem;
          padding: 0.9rem 1.35rem; border-top: 1px solid var(--border-subtle); background: rgba(9, 9, 11, 0.75);
        }
        .arch-links { display: flex; flex-wrap: wrap; gap: 0.6rem; }
        .arch-footer .btn { padding: 0.55rem 0.95rem; font-size: 0.82rem; }

        @media (max-width: 680px) {
          .arch-summary-grid { grid-template-columns: 1fr; }
          .arch-arrow { display: none; }
          .arch-pipeline { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
      `}</style>
    </div>
  );
}