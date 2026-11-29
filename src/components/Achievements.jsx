import React from 'react';
import { resumeData } from '../data/resumeData';
import { Trophy, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Achievements() {
  const triggerCelebration = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 }
    });
  };

  return (
    <section id="achievements" className="section section-alt">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <h2 className="section-title">Achievements & Honors</h2>
          <p className="section-subtitle">Recognition in prototype competitions, hackathons, and national-level innovation challenges</p>
        </div>

        <div className="achievements-grid">
          {resumeData.achievements.map((item, idx) => (
            <div
              key={item.id}
              className={`achievement-card reveal-on-scroll stagger-${idx + 1}`}
              onClick={triggerCelebration}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  triggerCelebration();
                }
              }}
              style={{ cursor: 'pointer' }}
              title="Click to celebrate!"
            >
              <div className="achievement-header">
                <div className="achievement-icon">
                  <Trophy size={20} />
                </div>
                <span className="achievement-year">{item.year}</span>
              </div>

              <h3 className="achievement-title">{item.title}</h3>
              <p className="achievement-desc">{item.description}</p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="achievement-badge-pill">{item.highlight}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-color)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Sparkles size={14} color="var(--bg-mybtn)" />
                  Click to celebrate
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
