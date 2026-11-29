import React from 'react';
import { resumeData } from '../data/resumeData';
import { Heart } from 'lucide-react';

export default function Footer({ onOpenResume }) {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-content">
        <div>
          <h3 className="footer-brand-title">{resumeData.personal.name}</h3>
          <p className="footer-brand-desc">{resumeData.personal.title} | {resumeData.personal.location}</p>
        </div>

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <a href="#about" style={{ color: 'var(--color-1)', textDecoration: 'none', fontSize: '11px' }}>About</a>
          <a href="#skills" style={{ color: 'var(--color-1)', textDecoration: 'none', fontSize: '11px' }}>Skills</a>
          <a href="#projects" style={{ color: 'var(--color-1)', textDecoration: 'none', fontSize: '11px' }}>Projects</a>
          <a href="#achievements" style={{ color: 'var(--color-1)', textDecoration: 'none', fontSize: '11px' }}>Achievements</a>
          <a
            href={resumeData.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--aero-accent)', textDecoration: 'none', fontSize: '11px', fontWeight: 'bold' }}
          >
            Resume
          </a>
        </div>

        <div className="footer-copy">
          <p>
            © {new Date().getFullYear()} <strong>{resumeData.personal.name}</strong>. Designed & Built with{' '}
            <Heart size={12} color="var(--bg-mybtn)" style={{ display: 'inline', verticalAlign: 'middle' }} />
          </p>
        </div>
      </div>
    </footer>
  );
}
