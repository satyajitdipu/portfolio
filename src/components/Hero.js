// Hero component - Main landing section with introduction and social links
import React from 'react';
import './Hero.css';
import { FaGithub, FaLinkedin, FaPhone, FaEnvelope, FaDownload, FaChevronDown } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-blob hero-blob-1"></div>
        <div className="hero-blob hero-blob-2"></div>
        <div className="hero-grid"></div>
      </div>

      <div className="container hero-content">
        <div className="hero-text">
          <span className="hero-eyebrow">
            <span className="status-dot"></span> Open to new opportunities
          </span>

          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Satyajit Sahoo</span>
          </h1>
          <h2 className="hero-subtitle">Software Engineer — Python Backend &amp; GenAI Applications</h2>
          <p className="hero-description">
            I build production Python applications, RESTful backend APIs, SaaS features and
            GenAI-powered applications, working across FastAPI, Flask, Django, React.js and AWS
            to turn complex requirements into clean, reliable systems.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Get In Touch</a>
            <a href="#projects" className="btn btn-secondary">View Work</a>
            <a
              href={`${process.env.PUBLIC_URL}/Satyajit_Sahoo_Resume.pdf`}
              download="Satyajit_Sahoo_Resume.pdf"
              className="btn btn-outline"
            >
              <FaDownload /> Resume
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/satyajitdipu" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/satyajit-sahoo-backend/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="tel:+916372754900" aria-label="Phone">
              <FaPhone />
            </a>
            <a href="mailto:satyajits101@gmail.com" aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-container">
            <img
              src={`${process.env.PUBLIC_URL}/profile.jpg`}
              alt="Portrait of Satyajit Sahoo, Software Engineer"
              className="profile-image"
              width="446"
              height="800"
              fetchpriority="high"
            />
          </div>
          <div className="floating-badge floating-badge-top">
            <strong>3+</strong>
            <span>Years Experience</span>
          </div>
          <div className="floating-badge floating-badge-bottom">
            <strong>3</strong>
            <span>Key Projects</span>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <FaChevronDown />
      </a>
    </section>
  );
};

export default Hero;
