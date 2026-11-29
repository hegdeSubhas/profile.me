import React, { useState, useEffect } from 'react';
import { resumeData } from '../data/resumeData';
import {
  TwitterIcon,
  DribbbleIcon,
  LinkedinIcon,
  AnalyticsBarIcon,
  KaggleIcon,
  InstagramIcon,
  GithubIcon
} from './Icons';
import { ChevronDown, FileText, ArrowRight } from 'lucide-react';

const domainInterests = [
  "Java Backend Development.",
  "Spring Boot & REST APIs.",
  "PostgreSQL & Database Design.",
  "Full Stack & AI Integration.",
  "Problem Solving & Hackathons."
];

export default function Hero({ onOpenResume }) {
  const [textIndex, setTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  useEffect(() => {
    const currentWord = domainInterests[textIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentWord.substring(0, displayedText.length + 1));
        if (displayedText.length === currentWord.length) {
          // Pause at full word
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayedText(currentWord.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % domainInterests.length);
        }
      }
    }, isDeleting ? 45 : typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, textIndex, typingSpeed]);

  return (
    <section id="home" className="video-hero-section">
      <div className="video-hero-content">
        {/* Greeting with Animated Waving Hand */}
        <h1 className="video-hero-greeting">
          Hi <span className="wave-emoji" role="img" aria-label="Waving hand">👋</span> , I'm <strong className="video-hero-name">{resumeData.personal.name}</strong>
        </h1>

        {/* Circular Avatar with Floating Animation */}
        <div className="video-avatar-container">
          <div className="video-avatar-circle">
            <img
              src="/profile.png"
              alt={resumeData.personal.name}
              className="video-avatar-img"
            />
          </div>
        </div>

        {/* Dynamic Typewriter Text ("I am into ...") */}
        <div className="video-typewriter-container">
          <p className="video-typewriter-sentence">
            I am into <span className="video-typewriter-dynamic">{displayedText}</span>
            <span className="video-typewriter-cursor">|</span>
          </p>
        </div>

        {/* Floating Circular Social Icon Buttons */}
        <div className="video-social-bar" role="navigation" aria-label="Social links">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="video-social-btn"
            aria-label="Twitter Profile"
            title="Twitter"
          >
            <TwitterIcon size={20} />
          </a>

          <a
            href="#projects"
            className="video-social-btn"
            aria-label="Portfolio Projects"
            title="Projects"
          >
            <DribbbleIcon size={20} />
          </a>

          <a
            href={resumeData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="video-social-btn"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <LinkedinIcon size={20} />
          </a>

          <a
            href="https://leetcode.com"
            target="_blank"
            rel="noopener noreferrer"
            className="video-social-btn"
            aria-label="LeetCode / Coding Analytics"
            title="Problem Solving"
          >
            <AnalyticsBarIcon size={20} />
          </a>

          <a
            href="https://kaggle.com"
            target="_blank"
            rel="noopener noreferrer"
            className="video-social-btn"
            aria-label="Kaggle Profile"
            title="Kaggle"
          >
            <KaggleIcon size={20} />
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="video-social-btn"
            aria-label="Instagram Profile"
            title="Instagram"
          >
            <InstagramIcon size={20} />
          </a>

          <a
            href={resumeData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="video-social-btn"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <GithubIcon size={20} />
          </a>
        </div>

        {/* Quick Action CTAs */}
        <div className="video-hero-actions">
          <a href="#about" className="btn-primary">
            Explore Portfolio
            <ArrowRight size={16} />
          </a>
          <a
            href={resumeData.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <FileText size={16} />
            View Resume
          </a>
        </div>

        {/* Scroll Indicator */}
        <a href="#about" className="video-scroll-indicator" aria-label="Scroll to content">
          <ChevronDown size={22} />
        </a>
      </div>
    </section>
  );
}
