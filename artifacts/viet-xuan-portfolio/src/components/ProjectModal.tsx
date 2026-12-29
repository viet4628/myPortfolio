import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { dictionary, type Lang, type Project } from '@/data/portfolio';

interface ProjectModalProps {
  lang: Lang;
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ lang, project, onClose }: ProjectModalProps) {
  const t = dictionary[lang];
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (project) dialogRef.current?.showModal();
  }, [project]);

  if (!project) return null;

  return (
    <dialog
      ref={dialogRef}
      className="modal-backdrop"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <section className="modal-card">
        <div className="modal-header">
          <div>
            <div className="modal-period-label">
              {project.period} · {project.role[lang]}
            </div>
            <h3 id="project-dialog-title">{project.name}</h3>
          </div>
          <button
            className="modal-close"
            type="button"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={14} />
            <span>{t.modal.close}</span>
          </button>
        </div>

        <div className="modal-body">
          <p>{project.details[lang]}</p>

          <div className="modal-highlights">
            <strong>{t.modal.highlights}</strong>
            <ul>
              {project.highlights[lang].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="modal-stack">
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <div className="modal-footer-actions">
            <a
              className="btn-teal"
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              <span>{t.modal.visit}</span>
              <ExternalLink size={14} />
            </a>
            {project.repoUrl && project.repoUrl !== project.url && (
              <a
                className="btn-dark"
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span>{t.modal.source}</span>
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </section>
    </dialog>
  );
}
