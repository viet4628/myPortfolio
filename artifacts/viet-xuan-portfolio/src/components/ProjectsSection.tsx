import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { dictionary, projects, type Lang, type Project } from '@/data/portfolio';
import { Reveal } from './MotionPrimitives';

interface ProjectsSectionProps {
  lang: Lang;
  onSelectProject: (project: Project) => void;
}

const bgClassMap: Record<string, string> = {
  notaryms: 'art-dark-notary',
  nongthinh: 'art-dark-warehouse',
  'smart-home-iot': 'art-dark-iot',
  'hackathon-aiot': 'art-dark-hackathon',
};

export function ProjectsSection({ lang, onSelectProject }: ProjectsSectionProps) {
  const t = dictionary[lang];
  const [activeId, setActiveId] = useState<string>(projects[0].id);

  return (
    <section className="section-block" id="projects">
      <div className="wrap">
        <Reveal className="section-head-block">
          <span className="eyebrow-mono">{t.projectsEyebrow}</span>
          <h2 className="section-title">{t.projectsTitle}</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="projects-accordion" role="list">
            {projects.map((project, index) => {
              const isActive = project.id === activeId;
              const bgClass = bgClassMap[project.id] ?? 'art-dark-notary';

              return (
                <article
                  key={project.id}
                  role="listitem"
                  className={`accordion-card ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveId(project.id)}
                  onMouseEnter={() => setActiveId(project.id)}
                  data-testid={`card-project-${project.id}`}
                >
                  <div className={`accordion-bg ${bgClass}`} aria-hidden="true">
                    <div className="art-grid-pattern" />
                  </div>

                  <div className="accordion-overlay" aria-hidden="true" />

                  {isActive ? (
                    <div className="accordion-content">
                      <div className="accordion-header-row">
                        <div className="accordion-top-badges">
                          <span className="project-tag-pill">{project.tag[lang]}</span>
                          <span className="project-period-pill">{project.period}</span>
                        </div>
                        <div className="art-floating-badge">
                          <strong>{project.impact}</strong>
                          <span>{project.impactLabel[lang]}</span>
                        </div>
                      </div>

                      <div className="accordion-main-copy">
                        <h3>{project.name}</h3>
                        <p>{project.summary[lang]}</p>

                        <div className="accordion-stack">
                          {project.stack.map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>

                        <div className="accordion-actions">
                          <a
                            className="project-link-pill"
                            href={project.url}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            data-testid={`link-project-${project.id}`}
                          >
                            {project.url.includes('github.com') && <FaGithub size={13} />}
                            <span>{project.urlLabel}</span>
                            <ExternalLink size={12} />
                          </a>

                          <button
                            type="button"
                            className="project-detail-pill"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectProject(project);
                            }}
                            data-testid={`button-details-${project.id}`}
                          >
                            <span>{t.projectDetailBtn}</span>
                            <ArrowRight size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      className="accordion-slice-label"
                      role="button"
                      tabIndex={0}
                      aria-label={project.name}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveId(project.id);
                        }
                      }}
                    >
                      <span className="slice-index">0{index + 1}</span>
                      <span className="slice-title-vertical">{project.name}</span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
