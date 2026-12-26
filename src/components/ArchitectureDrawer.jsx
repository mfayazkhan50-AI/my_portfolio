import React, { useEffect, useState } from 'react';
import { ExternalLink, GitBranch, X } from 'lucide-react';

const PIPELINES = {
  'competitrack-ai': [
    { stage: 'Trigger', tech: 'FastAPI', note: 'Schedules SKU runs & validates thresholds with Pydantic.' },
    { stage: 'Extract', tech: 'Playwright', note: 'Captures live price & stock signals from JS storefronts.' },
    { stage: 'Reason', tech: 'LangGraph', note: 'Computes deltas against baseline state and filters noise.' },
    { stage: 'Alert', tech: 'Webhook', note: 'Emits structured alerts to Slack & monitoring UI.' }
  ],
  bizbrain: [
    { stage: 'Ingest', tech: 'Chunker', note: 'Preserves filename, section, and page metadata.' },
    { stage: 'Retrieve', tech: 'Chroma + BM25', note: 'Combines dense vectors with exact lexical matching.' },
    { stage: 'Evaluate', tech: 'RAGAS', note: 'Audits faithfulness, precision, and context recall.' },
    { stage: 'Serve', tech: 'Docker API', note: 'Returns grounded answers with inline citations.' }
  ],
  'clinicflow-ai': [
    { stage: 'Route', tech: 'LangGraph', note: 'Separates FAQ turns from appointment bookings.' },
    { stage: 'Ground', tech: 'Clinic RAG', note: 'Answers prep & hours strictly from verified docs.' },
    { stage: 'Persist', tech: 'SQLite', note: 'Checks slot availability before committing rows.' },
    { stage: 'Ops View', tech: 'FastAPI', note: 'Surfaces captured bookings for staff follow-up.' }
  ],
  urdugpt: [
    { stage: 'Corpus', tech: 'Pairs', note: 'Prepares Urdu instructions and preference pairs.' },
    { stage: 'SFT', tech: 'PEFT LoRA', note: 'Adapts instruction format on constrained VRAM.' },
    { stage: 'DPO', tech: 'TRL', note: 'Aligns tone & helpfulness without a reward model.' },
    { stage: 'Export', tech: 'PyTorch', note: 'Publishes reproducible configs & eval scripts.' }
  ]
};

export default function ArchitectureDrawer({ project, onClose }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;
  const steps = PIPELINES[project.id] || PIPELINES['competitrack-ai'];
  const current = steps[active] || steps[0];

  return (
    <div className="drawer-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <span className="eyebrow mono">{project.domain}</span>
            <h3>{project.title} — Pipeline</h3>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <p className="drawer-lead">{project.summary}</p>

        <div className="pipe-grid">
          {steps.map((step, i) => (
            <button
              key={step.stage}
              type="button"
              className={`pipe-btn ${i === active ? 'is-active' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="mono">0{i + 1}</span>
              <strong>{step.stage}</strong>
              <small className="mono">{step.tech}</small>
            </button>
          ))}
        </div>

        <div className="pipe-card">
          <div className="pipe-card-head">
            <GitBranch size={15} />
            <strong>{current.stage}</strong>
            <span className="mono">{current.tech}</span>
          </div>
          <p>{current.note}</p>
        </div>

        <div className="drawer-links">
          {project.demoUrl && (
            <a className="btn-primary-glow mag-btn" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              <span className="mag-inner">Live Demo <ExternalLink size={14} /></span>
            </a>
          )}
          {project.repoUrl && (
            <a className="btn-glass mag-btn" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              <span className="mag-inner">GitHub <ExternalLink size={14} /></span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}