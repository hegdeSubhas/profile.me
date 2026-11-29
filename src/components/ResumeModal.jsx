import React from 'react';
import { resumeData } from '../data/resumeData';
import { X, Printer } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Resume Modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={22} />
        </button>

        {/* Action Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid var(--bg-footer)', paddingBottom: '16px' }}>
          <div>
            <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-1)' }}>Resume Preview</h2>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-color)' }}>Standard formatted copy of Subhas Hegde's resume</p>
          </div>
          <button onClick={handlePrint} className="btn-secondary" style={{ padding: '8px 16px', fontSize: 'var(--text-xs)' }}>
            <Printer size={16} />
            Print / Save PDF
          </button>
        </div>

        {/* Resume Content Sheet */}
        <div style={{ background: '#ffffff', padding: '24px', border: '1px solid #cbd5e1', borderRadius: 'var(--radius-md)', color: '#111827', fontFamily: 'var(--font-family)' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', borderBottom: '1px solid #111827', paddingBottom: '12px', marginBottom: '16px' }}>
            <h1 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-weight-bold)', letterSpacing: '1px', marginBottom: '4px', color: '#111827' }}>
              SUBHAS HEGDE
            </h1>
            <p style={{ fontSize: 'var(--text-xs)', color: '#475569', marginBottom: '6px' }}>
              {resumeData.personal.location}
            </p>
            <p style={{ fontSize: 'var(--text-xs)', color: '#111827' }}>
              <span>{resumeData.personal.phone}</span> | <span>{resumeData.personal.email}</span> | <a href={resumeData.personal.linkedin} target="_blank" rel="noreferrer" style={{ color: '#0284c7' }}>LinkedIn</a> | <a href={resumeData.personal.github} target="_blank" rel="noreferrer" style={{ color: '#0284c7' }}>GitHub</a>
            </p>
          </div>

          {/* Professional Summary */}
          <div style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-weight-bold)', borderBottom: '1px solid #cbd5e1', paddingBottom: '3px', marginBottom: '6px', color: '#111827' }}>
              Professional Summary
            </h3>
            <p style={{ fontSize: 'var(--text-xs)', lineHeight: 'var(--lh-18)', textAlign: 'justify', color: '#1e293b' }}>
              {resumeData.summary}
            </p>
          </div>

          {/* Education */}
          <div style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-weight-bold)', borderBottom: '1px solid #cbd5e1', paddingBottom: '3px', marginBottom: '6px', color: '#111827' }}>
              Education
            </h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', fontWeight: 'var(--font-weight-bold)', color: '#111827' }}>
              <span>SDM Institute of Technology, Ujire</span>
              <span>Aug 2023 – May 2027</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', fontStyle: 'italic', color: '#475569', marginTop: '2px' }}>
              <span>B.E. in Computer Science and Engineering (CGPA: 8.85/10)</span>
              <span>Dakshina Kannada, Karnataka</span>
            </div>
          </div>

          {/* Technical Skills */}
          <div style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-weight-bold)', borderBottom: '1px solid #cbd5e1', paddingBottom: '3px', marginBottom: '6px', color: '#111827' }}>
              Technical Skills
            </h3>
            <div style={{ fontSize: 'var(--text-xs)', lineHeight: 'var(--lh-20)', color: '#1e293b' }}>
              <p><strong>Languages:</strong> {resumeData.skills.languages.join(', ')}</p>
              <p><strong>Java Technologies:</strong> {resumeData.skills.javaTechnologies.join(', ')}</p>
              <p><strong>Backend:</strong> {resumeData.skills.backend.join(', ')}</p>
              <p><strong>Frontend:</strong> {resumeData.skills.frontend.join(', ')}</p>
              <p><strong>Databases:</strong> {resumeData.skills.databases.join(', ')}</p>
              <p><strong>Tools:</strong> {resumeData.skills.tools.join(', ')}</p>
              <p><strong>CS Fundamentals:</strong> {resumeData.skills.csFundamentals.join(', ')}</p>
            </div>
          </div>

          {/* Experience */}
          <div style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-weight-bold)', borderBottom: '1px solid #cbd5e1', paddingBottom: '3px', marginBottom: '6px', color: '#111827' }}>
              Experience
            </h3>
            {resumeData.experience.map((exp, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', fontWeight: 'var(--font-weight-bold)', color: '#111827' }}>
                  <span>{exp.company}</span>
                  <span>{exp.period}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', fontStyle: 'italic', color: '#475569', marginBottom: '4px' }}>
                  <span>{exp.title}</span>
                  <span>{exp.location}</span>
                </div>
                <ul style={{ paddingLeft: '18px', fontSize: 'var(--text-xs)', lineHeight: 'var(--lh-18)', color: '#1e293b' }}>
                  {exp.points.map((pt, pI) => (
                    <li key={pI} style={{ marginBottom: '3px' }}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-weight-bold)', borderBottom: '1px solid #cbd5e1', paddingBottom: '3px', marginBottom: '6px', color: '#111827' }}>
              Projects
            </h3>
            {resumeData.projects.map((proj, i) => (
              <div key={i} style={{ marginBottom: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', fontWeight: 'var(--font-weight-bold)', color: '#111827' }}>
                  <span>{proj.title}</span>
                  <span>{proj.period}</span>
                </div>
                <div style={{ fontSize: 'var(--text-xs)', color: '#475569', marginBottom: '4px' }}>
                  <em>Tech Stack:</em> {proj.techStack.join(', ')}
                </div>
                <ul style={{ paddingLeft: '18px', fontSize: 'var(--text-xs)', lineHeight: 'var(--lh-18)', color: '#1e293b' }}>
                  {proj.points.map((pt, pI) => (
                    <li key={pI} style={{ marginBottom: '2px' }}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-weight-bold)', borderBottom: '1px solid #cbd5e1', paddingBottom: '3px', marginBottom: '6px', color: '#111827' }}>
              Achievements
            </h3>
            <ul style={{ paddingLeft: '18px', fontSize: 'var(--text-xs)', lineHeight: 'var(--lh-20)', color: '#1e293b' }}>
              {resumeData.achievements.map((ach) => (
                <li key={ach.id}>
                  <strong>{ach.title}</strong> – {ach.description}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
