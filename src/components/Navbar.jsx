import React, { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Navbar({ onOpenResume }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${(totalScroll / windowHeight) * 100}%`;
      setScrollProgress(scroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        className="scroll-progress-bar"
        style={{ width: scrollProgress }}
        aria-hidden="true"
      />

      <nav className="navbar" role="navigation" aria-label="Main Navigation">
        <div className="container nav-container">
          <a href="#home" className="nav-logo" onClick={closeMobileMenu}>
            <span className="nav-logo-bracket">&lt;</span>
            <span className="nav-logo-fancy">Subhas Hegde</span>
            <span className="nav-logo-bracket">&gt;</span>
          </a>

          <button
            className="nav-mobile-toggle"
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            <li><a href="#about" className="nav-link" onClick={closeMobileMenu}>About</a></li>
            <li><a href="#skills" className="nav-link" onClick={closeMobileMenu}>Skills</a></li>
            <li><a href="#experience" className="nav-link" onClick={closeMobileMenu}>Experience</a></li>
            <li><a href="#projects" className="nav-link" onClick={closeMobileMenu}>Projects</a></li>
            <li><a href="#achievements" className="nav-link" onClick={closeMobileMenu}>Achievements</a></li>
            <li><a href="#education" className="nav-link" onClick={closeMobileMenu}>Education</a></li>
            <li><a href="#contact" className="nav-link" onClick={closeMobileMenu}>Contact</a></li>
            <li>
              <a
                href={resumeData.personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-btn"
                onClick={closeMobileMenu}
                aria-label="Open Resume PDF"
              >
                <FileText size={16} />
                Resume
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}
