import React from 'react';
import { resumeData } from '../data/resumeData';
import { Calendar, MapPin } from 'lucide-react';

export default function Education() {
  const edu = resumeData.education[0];

  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">Academic foundations in Computer Science & Engineering</p>
        </div>

        <div className="education-card reveal-on-scroll">
          <div className="edu-header">
            <div>
              <h3 className="edu-institution">{edu.institution}</h3>
              <p className="edu-degree">{edu.degree}</p>
            </div>
            <span className="edu-score-pill">{edu.score}</span>
          </div>

          <div className="edu-details">
            <span>
              <Calendar size={14} />
              {edu.duration}
            </span>
            <span>
              <MapPin size={14} />
              {edu.location}
            </span>
          </div>

          <ul className="edu-highlights-list">
            {edu.highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
