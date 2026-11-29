import React, { useState, useEffect, useRef } from 'react';
import { resumeData } from '../data/resumeData';
import { Award, BookOpen, Briefcase, Code, CheckCircle2 } from 'lucide-react';

export default function About() {
  const [animatedCGPA, setAnimatedCGPA] = useState(0);
  const sectionRef = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          // Count up animation for CGPA (0 to 8.85)
          let start = 0;
          const target = 8.85;
          const duration = 1200;
          const startTime = performance.now();

          const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const currentVal = (progress * target).toFixed(2);
            setAnimatedCGPA(currentVal);
            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            }
          };

          requestAnimationFrame(updateCounter);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const statIcons = [
    <BookOpen key="0" size={24} color="var(--aero-accent)" />,
    <Briefcase key="1" size={24} color="var(--aero-accent)" />,
    <Award key="2" size={24} color="var(--aero-accent)" />,
    <Code key="3" size={24} color="var(--aero-accent)" />
  ];

  return (
    <section id="about" className="section section-alt" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">A brief introduction to my background, strengths, and engineering philosophy</p>
        </div>

        <div className="stats-grid">
          {resumeData.stats.map((stat, idx) => (
            <div key={idx} className={`stat-card reveal-on-scroll stagger-${idx + 1}`}>
              <div style={{ marginBottom: '8px' }}>{statIcons[idx]}</div>
              <div className="stat-value">
                {idx === 0 ? `${animatedCGPA || '8.85'} / 10` : stat.value}
              </div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-desc">{stat.description}</div>
            </div>
          ))}
        </div>

        <div className="about-content-card reveal-on-scroll">
          <p className="about-text">
            {resumeData.summary}
          </p>

          <div className="about-highlights">
            <div className="about-highlight-item">
              <CheckCircle2 className="about-highlight-icon" size={20} />
              <div className="about-highlight-text">
                <strong>Backend Engineering Core</strong>
                <p>Specialized in Core Java, Spring Boot microservices, Spring Data JPA, and high-performance RESTful APIs.</p>
              </div>
            </div>

            <div className="about-highlight-item">
              <CheckCircle2 className="about-highlight-icon" size={20} />
              <div className="about-highlight-text">
                <strong>Database & Data Architecture</strong>
                <p>Skilled in designing relational schemas, writing optimized SQL queries, and integrating PostgreSQL & MongoDB.</p>
              </div>
            </div>

            <div className="about-highlight-item">
              <CheckCircle2 className="about-highlight-icon" size={20} />
              <div className="about-highlight-text">
                <strong>Full-Stack & AI Integration</strong>
                <p>Versatile with React.js, Tailwind CSS frontend design, and integrating modern AI evaluation APIs into workflows.</p>
              </div>
            </div>

            <div className="about-highlight-item">
              <CheckCircle2 className="about-highlight-icon" size={20} />
              <div className="about-highlight-text">
                <strong>Problem-Solving & Hackathons</strong>
                <p>Proven track record with 1st place at Anveshana Prototype Competition and National Top 10 in Innovate-A-Thon.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
