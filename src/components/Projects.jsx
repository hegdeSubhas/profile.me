import React from 'react';
import { resumeData } from '../data/resumeData';
import { Calendar, Code2 } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Real-world applications showcasing backend architecture, Spring Boot, and AI integration</p>
        </div>

        <div className="projects-grid">
          {resumeData.projects.map((project, idx) => (
            <div key={project.id} className={`project-card reveal-on-scroll stagger-${idx + 1}`}>
              <div className="project-card-header">
                <div className="project-icon-box">
                  <Code2 size={24} />
                </div>
                <span className="project-status-tag">
                  {project.status.includes('Active') || project.status.includes('Progress') ? (
                    <span className="live-dot" aria-label="Live / Active Project"></span>
                  ) : null}
                  {project.status}
                </span>
              </div>

              <div className="project-card-body">
                <h3 className="project-title">{project.title}</h3>
                <div className="project-period">
                  <Calendar size={14} />
                  <span>{project.period}</span>
                </div>

                <p className="project-overview">{project.overview}</p>

                <ul className="project-points-list">
                  {project.points.map((point, pIdx) => (
                    <li key={pIdx}>{point}</li>
                  ))}
                </ul>

                <div className="project-tech-tags">
                  {project.techStack.map((tech, tIdx) => (
                    <span key={tIdx} className="project-tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card-footer">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <GithubIcon size={16} />
                    <span>View on GitHub</span>
                  </a>

                  <button
                    onClick={() => onSelectProject(project)}
                    className="btn-primary"
                    style={{ padding: '6px 12px', fontSize: '11px' }}
                    aria-label={`View quick summary for ${project.title}`}
                  >
                    Details Modal
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
