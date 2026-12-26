import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { PROJECTS } from '../data/portfolioData';
import ProjectCard from './ProjectCard';
import ArchitectureModal from './ArchitectureModal';

export default function Projects({ featuredOnly = false }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [inspectedProject, setInspectedProject] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const inspectId = searchParams.get('inspect');
    if (inspectId) {
      const match = PROJECTS.find((item) => item.id === inspectId);
      if (match) setInspectedProject(match);
    }
  }, [searchParams]);

  const handleCloseModal = () => {
    setInspectedProject(null);
    if (searchParams.has('inspect')) {
      const next = new URLSearchParams(searchParams);
      next.delete('inspect');
      setSearchParams(next, { replace: true });
    }
  };

  const categories = useMemo(() => ['All', ...new Set(PROJECTS.map((p) => p.category))], []);

  const visibleProjects = useMemo(() => {
    if (featuredOnly) return PROJECTS.filter((p) => p.featured);
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [featuredOnly, selectedCategory]);

  return (
    <section className="projects-section">
      <div className="container">
        <div className="projects-header">
          <div>
            <span className="section-tag">{featuredOnly ? 'FEATURED PROJECTS' : 'PROJECTS'}</span>
            <h2>{featuredOnly ? 'Selected AI Systems' : 'AI Agents, RAG & LLM Architectures'}</h2>
            <p>
              {featuredOnly
                ? 'Click "Inspect Pipeline" on any project to explore its architecture nodes, or launch live demos and GitHub code.'
                : 'Filter deployed systems by focus area and inspect every pipeline node, tech stack decision, demo, and GitHub repository.'}
            </p>
          </div>
          {featuredOnly && (
            <Link className="btn btn-secondary" to="/projects">
              All Projects ({PROJECTS.length}) <ArrowRight size={16} />
            </Link>
          )}
        </div>

        {!featuredOnly && (
          <div className="project-filters" role="tablist" aria-label="Filter projects by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-pill mono ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onInspect={(item) => setInspectedProject(item)} />
          ))}
        </div>
      </div>

      <ArchitectureModal project={inspectedProject} onClose={handleCloseModal} />

      <style>{`
        .projects-section { padding: clamp(4.25rem, 7.5vw, 6.25rem) 0; }
        .projects-header { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 1rem; margin-bottom: 2rem; }
        .projects-header h2 { margin: 0.55rem 0 0.45rem; font-size: clamp(1.75rem, 3.6vw, 2.45rem); }
        .projects-header p { max-width: 650px; margin: 0; color: var(--text-muted); font-size: 0.95rem; }
        .project-filters { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2rem; }
        .filter-pill {
          padding: 0.44rem 0.92rem; border-radius: 999px; border: 1px solid var(--border-subtle);
          background: rgba(248, 250, 252, 0.03); color: var(--text-secondary); font-size: 0.78rem;
          cursor: pointer; transition: all 0.2s var(--ease-out-expo);
        }
        .filter-pill:hover { border-color: var(--border-strong); color: var(--text-main); }
        .filter-pill.active { background: rgba(16, 185, 129, 0.14); border-color: rgba(16, 185, 129, 0.5); color: #A7F3D0; }
        .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 1.5rem; }
      `}</style>
    </section>
  );
}