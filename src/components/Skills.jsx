import React, { useState } from 'react';
import { resumeData } from '../data/resumeData';
import { Code, Server, Layout, Database, Wrench, Binary } from 'lucide-react';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', name: 'All Skills' },
    { id: 'languages', name: 'Languages' },
    { id: 'java', name: 'Java Technologies' },
    { id: 'backend', name: 'Backend' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'databases', name: 'Databases' },
    { id: 'tools', name: 'Tools' },
    { id: 'fundamentals', name: 'CS Fundamentals' }
  ];

  const skillGroups = [
    {
      id: 'languages',
      title: 'Languages',
      icon: <Code size={20} />,
      items: resumeData.skills.languages
    },
    {
      id: 'java',
      title: 'Java Technologies',
      icon: <Server size={20} />,
      items: resumeData.skills.javaTechnologies
    },
    {
      id: 'backend',
      title: 'Backend Frameworks & APIs',
      icon: <Server size={20} />,
      items: resumeData.skills.backend
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      icon: <Layout size={20} />,
      items: resumeData.skills.frontend
    },
    {
      id: 'databases',
      title: 'Databases & Persistence',
      icon: <Database size={20} />,
      items: resumeData.skills.databases
    },
    {
      id: 'tools',
      title: 'Developer Tools & Platforms',
      icon: <Wrench size={20} />,
      items: resumeData.skills.tools
    },
    {
      id: 'fundamentals',
      title: 'Computer Science Fundamentals',
      icon: <Binary size={20} />,
      items: resumeData.skills.csFundamentals
    }
  ];

  const displayedGroups =
    activeTab === 'all'
      ? skillGroups
      : skillGroups.filter((g) => g.id === activeTab);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">A comprehensive breakdown of tools, frameworks, and technologies I work with</p>
        </div>

        <div className="skills-tabs reveal-on-scroll" role="tablist" aria-label="Skills Category Filter">
          {categories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeTab === cat.id}
              className={`skill-tab-btn ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="skills-cards-grid">
          {displayedGroups.map((group, idx) => (
            <div key={group.id} className={`skill-category-card reveal-on-scroll stagger-${(idx % 4) + 1}`}>
              <div className="skill-category-header">
                <span className="skill-category-icon">{group.icon}</span>
                <h3 className="skill-category-title">{group.title}</h3>
              </div>
              <div className="skill-items-list">
                {group.items.map((item, i) => (
                  <span key={i} className="skill-item-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
