import React from 'react';
import { resumeData } from '../data/resumeData';
import { Calendar, MapPin } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">Practical engineering experience and professional software training</p>
        </div>

        <div className="timeline-wrapper">
          {resumeData.experience.map((exp, idx) => (
            <div key={idx} className="timeline-item reveal-on-scroll">
              <div className="timeline-dot" aria-hidden="true"></div>
              <div className="timeline-card">
                <span className="timeline-badge">{exp.type}</span>
                <h3 className="timeline-role">{exp.title}</h3>
                <h4 className="timeline-company">{exp.company}</h4>

                <div className="timeline-meta">
                  <span>
                    <Calendar size={14} />
                    {exp.period}
                  </span>
                  <span>
                    <MapPin size={14} />
                    {exp.location}
                  </span>
                </div>

                <ul className="timeline-points">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>

                <div className="timeline-tech-stack">
                  {exp.technologies.map((tech, tIdx) => (
                    <span key={tIdx} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
