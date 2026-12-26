import React from 'react';
import { Package } from 'lucide-react';
import { DEPENDENCY_MANIFEST } from '../data/portfolioData';

export default function DependencyManifest() {
  return (
    <div className="manifest-card os-card">
      <div className="manifest-head mono">
        <span className="manifest-file">
          <Package size={14} /> pyproject.toml
        </span>
        <span className="manifest-badge">python &gt;= 3.11</span>
      </div>

      <div className="manifest-grid mono">
        {DEPENDENCY_MANIFEST.map((section) => (
          <div className="manifest-group" key={section.group}>
            <div className="manifest-table-name">[tool.fayazos.{section.group}]</div>
            <ul>
              {section.packages.map((pkg) => (
                <li key={pkg}>{pkg}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <style>{`
        .manifest-card { overflow: hidden; margin-top: 1.5rem; }
        .manifest-head {
          display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;
          padding: 0.7rem 1rem; border-bottom: 1px solid var(--border-subtle);
          background: rgba(255, 255, 255, 0.02); font-size: 0.76rem;
        }
        .manifest-file { display: inline-flex; align-items: center; gap: 0.45rem; color: var(--text-main); font-weight: 600; }
        .manifest-file svg { color: var(--accent-bright); }
        .manifest-badge {
          padding: 0.14rem 0.5rem; border-radius: 999px; font-size: 0.68rem;
          background: rgba(16, 185, 129, 0.12); color: var(--accent-bright);
          border: 1px solid rgba(16, 185, 129, 0.25);
        }
        .manifest-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 1.15rem; padding: 1.15rem 1rem; font-size: 0.76rem;
        }
        .manifest-table-name { color: var(--accent-bright); margin-bottom: 0.45rem; font-weight: 600; }
        .manifest-group ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.28rem; color: var(--text-secondary); }
        .manifest-group li::before { content: '› '; color: var(--text-dim); }
      `}</style>
    </div>
  );
}