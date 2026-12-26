import React from 'react';
import { Cpu, ExternalLink, GitBranch, TrendingUp } from 'lucide-react';
import { handleSpotlightMove } from '../hooks/useMotion';
import { Github } from './BrandIcons';

function UrduGPTVisual() {
  return (
    <div className="urdu-visual mono" aria-hidden="true">
      <div className="urdu-visual-head">
        <span>PIPELINE // SFT + DPO</span>
        <span className="urdu-badge">LoRA r=16</span>
      </div>
      <div className="urdu-stages">
        <div className="urdu-stage">
          <small>BASE</small>
          <strong>Open LLM</strong>
        </div>
        <span className="urdu-link">→</span>
        <div className="urdu-stage lit">
          <small>STAGE 01</small>
          <strong>LoRA SFT</strong>
        </div>
        <span className="urdu-link">→</span>
        <div className="urdu-stage lit">
          <small>STAGE 02</small>
          <strong>TRL DPO</strong>
        </div>
      </div>
      <div className="urdu-metrics tabular">
        <span><span>adapter:</span> peft-lora</span>
        <span><span>alignment:</span> preference-pairs</span>
        <span><span>target:</span> urdu-instruct</span>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, onInspect }) {
  return (
    <article className="project-card glass-card spotlight-card" onMouseMove={handleSpotlightMove}>
      <div className="project-topbar mono">
        <span className="project-mod-id">{project.status}</span>
        <span className="project-metric">{project.metric}</span>
      </div>

      <div className="project-media">
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={`${project.title} preview`}
            width={project.imageWidth || 1200}
            height={project.imageHeight || 675}
            loading="lazy"
          />
        ) : project.visualType === 'urdugpt-pipeline' ? (
          <UrduGPTVisual />
        ) : (
          <div className="project-media-placeholder mono" aria-hidden="true">
            <Cpu size={30} />
            <span>{project.category}</span>
          </div>
        )}
        <span className="project-category-badge mono">{project.category}</span>
      </div>

      <div className="project-body">
        {project.impactHighlight && (
          <div className="project-impact-bar">
            <TrendingUp size={15} aria-hidden="true" />
            <span>{project.impactHighlight}</span>
          </div>
        )}

        <div className="project-tags mono">
          {project.tags.map((tag) => (
            <span className="project-tag" key={tag}>{tag}</span>
          ))}
        </div>

        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>

        <div className="project-details">
          <p><strong>Problem:</strong> {project.problem}</p>
          <p><strong>Solution:</strong> {project.solution}</p>
        </div>

        <div className="project-stack" aria-label="Technology stack">
          {project.stack.map((tech) => (
            <span className="stack-chip mono" key={tech}>{tech}</span>
          ))}
        </div>

        {project.demoData && (
          <p className="project-note">Uses sample clinic data for demonstration.</p>
        )}

        <div className="project-links">
          {project.architecture && onInspect && (
            <button type="button" className="btn btn-primary" onClick={() => onInspect(project)}>
              <GitBranch size={14} /> Inspect Pipeline
            </button>
          )}
          {project.demoUrl && (
            <a className="btn project-action-link" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              Live Demo <ExternalLink size={14} />
            </a>
          )}
          {project.repoUrl && (
            <a className="btn project-action-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              <Github size={14} /> GitHub
            </a>
          )}
        </div>
      </div>

      <style>{`
        .project-card { display: flex; flex-direction: column; height: 100%; }
        .project-topbar {
          display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;
          padding: 0.62rem 1rem; border-bottom: 1px solid var(--border-subtle);
          background: rgba(248, 250, 252, 0.025); font-size: 0.7rem;
        }
        .project-mod-id { color: var(--accent-bright); font-weight: 600; }
        .project-metric { color: var(--text-muted); }
        .project-media {
          position: relative; aspect-ratio: 16 / 9; overflow: hidden;
          background: #0D1017; border-bottom: 1px solid var(--border-subtle);
        }
        .project-media img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform 0.45s var(--ease-out-expo); }
        .project-card:hover .project-media img { transform: scale(1.03); }
        .project-media-placeholder {
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.55rem;
          width: 100%; height: 100%; color: var(--accent-bright); font-size: 0.82rem;
        }
        .project-category-badge {
          position: absolute; top: 0.7rem; left: 0.7rem; padding: 0.24rem 0.58rem; border-radius: 999px;
          background: rgba(10, 13, 18, 0.88); border: 1px solid rgba(16, 185, 129, 0.4);
          color: #A7F3D0; font-size: 0.68rem; backdrop-filter: blur(8px);
        }
        .urdu-visual {
          width: 100%; height: 100%; padding: 1.15rem; display: flex; flex-direction: column; justify-content: space-between;
          background: radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.18), transparent 55%), linear-gradient(180deg, #131720 0%, #0A0D12 100%);
        }
        .urdu-visual-head { display: flex; justify-content: flex-end; align-items: center; gap: 0.5rem; font-size: 0.68rem; color: var(--text-muted); }
        .urdu-badge { padding: 0.15rem 0.45rem; border-radius: 5px; background: rgba(16, 185, 129, 0.14); border: 1px solid rgba(16, 185, 129, 0.3); color: var(--accent-bright); }
        .urdu-stages { display: flex; align-items: center; justify-content: space-between; gap: 0.4rem; }
        .urdu-stage { flex: 1; padding: 0.6rem 0.55rem; border-radius: 8px; border: 1px solid var(--border-subtle); background: rgba(25, 31, 43, 0.85); display: flex; flex-direction: column; gap: 0.15rem; }
        .urdu-stage.lit { border-color: rgba(16, 185, 129, 0.42); background: rgba(16, 185, 129, 0.1); }
        .urdu-stage small { font-size: 0.58rem; color: var(--text-muted); }
        .urdu-stage.lit small { color: var(--accent-bright); }
        .urdu-stage strong { font-size: 0.78rem; color: var(--text-main); font-family: var(--font-heading); }
        .urdu-link { color: var(--accent-emerald); font-size: 0.85rem; }
        .urdu-metrics { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.4rem; padding-top: 0.65rem; border-top: 1px solid var(--border-subtle); font-size: 0.66rem; color: #A7F3D0; }
        .urdu-metrics span span { color: var(--text-muted); }
        .project-body { display: flex; flex: 1; flex-direction: column; padding: 1.4rem; }
        .project-impact-bar {
          display: flex; align-items: flex-start; gap: 0.55rem; margin-bottom: 0.9rem;
          padding: 0.65rem 0.8rem; border-radius: 9px;
          background: rgba(16, 185, 129, 0.09); border: 1px solid rgba(16, 185, 129, 0.28);
          color: #D1FAE5; font-size: 0.81rem; font-weight: 500; line-height: 1.45;
        }
        .project-impact-bar svg { color: var(--accent-bright); flex: 0 0 auto; margin-top: 2px; }
        .project-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.55rem; font-size: 0.7rem; color: var(--text-muted); }
        .project-tag:not(:last-child)::after { content: ' ·'; margin-left: 0.35rem; color: rgba(148, 163, 184, 0.45); }
        .project-body h3 { margin: 0 0 0.5rem; font-size: 1.24rem; }
        .project-summary { margin: 0 0 0.9rem; color: var(--text-secondary); font-size: 0.89rem; line-height: 1.58; }
        .project-details { display: grid; gap: 0.45rem; margin-bottom: 1rem; font-size: 0.82rem; color: var(--text-muted); }
        .project-details p { margin: 0; line-height: 1.52; }
        .project-details strong { color: var(--text-main); font-weight: 600; }
        .project-stack { display: flex; flex-wrap: wrap; gap: 0.38rem; margin-top: auto; padding-top: 0.5rem; }
        .stack-chip { padding: 0.2rem 0.52rem; border-radius: 6px; font-size: 0.71rem; background: rgba(248, 250, 252, 0.04); border: 1px solid var(--border-subtle); color: #E2E8F0; }
        .project-note { margin: 0.75rem 0 0; font-size: 0.74rem; color: var(--text-muted); font-style: italic; }
        .project-links { display: flex; flex-wrap: wrap; gap: 0.55rem; margin-top: 1.2rem; }
        .project-links .btn { padding: 0.54rem 0.88rem; font-size: 0.8rem; }
        .project-action-link {
          background: rgba(248, 250, 252, 0.06);
          border-color: var(--border-strong);
          color: #F8FAFC !important;
        }
        .project-action-link:hover {
          background: rgba(16, 185, 129, 0.14);
          border-color: rgba(52, 211, 153, 0.55);
          color: #FFFFFF !important;
        }
      `}</style>
    </article>
  );
}