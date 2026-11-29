import React from 'react';
import { X, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Project Details Modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={22} />
        </button>

        <div style={{ marginBottom: '20px' }}>
          <span className="project-status-tag" style={{ marginBottom: '10px', display: 'inline-block' }}>
            {project.status}
          </span>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--color-1)', marginBottom: '8px' }}>
            {project.title}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-color)' }}>
            <Calendar size={14} />
            <span>{project.period}</span>
          </div>
        </div>

        <p style={{ fontSize: '15px', lineHeight: '25px', color: 'var(--color-1)', marginBottom: '20px' }}>
          {project.overview}
        </p>

        <div style={{ marginBottom: '20px' }}>
          <h4 style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '10px', color: 'var(--color-1)' }}>
            Key Responsibilities & Architectural Features
          </h4>
          <ul style={{ listStyle: 'none' }}>
            {project.points.map((pt, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '8px', fontSize: '15px', color: 'var(--color-1)' }}>
                <CheckCircle2 size={18} color="var(--color-4)" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '10px', color: 'var(--color-1)' }}>
            Technologies Used
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {project.techStack.map((tech, i) => (
              <span key={i} className="tech-pill" style={{ fontSize: '11px', padding: '5px 10px' }}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ fontSize: '11px', padding: '8px 16px' }}
          >
            <GithubIcon size={16} />
            View Repository
          </a>
          <button onClick={onClose} className="btn-outline" style={{ fontSize: '11px', padding: '8px 16px' }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
