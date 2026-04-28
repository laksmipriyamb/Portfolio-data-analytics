
import { FaLinkedinIn } from 'react-icons/fa';
import { MdEmail, MdDownload } from 'react-icons/md';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero section">
      <div className="container hero-content animate-fade-in">
        <div className="hero-text-container">
          <h3 className="hero-subtitle">Hello, I'm</h3>
          <h1 className="hero-title">Sonu M B</h1>
          <h2 className="hero-role gradient-text">Data & BI Analyst</h2>
          
          <p className="hero-description">
            Postgraduate in Data Analytics with expertise in data visualization,
            business intelligence reporting, and turning complex datasets into 
            actionable insights. Passionate about leveraging data to drive business growth.
          </p>
          
          <div className="hero-buttons">
            <a href="mailto:sonu.insights@gmail.com" className="btn btn-primary">
              <MdEmail className="btn-icon" /> Email Me
            </a>
            <a href="www.linkedin.com/in/sonu-m-b-bb3944284" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn className="btn-icon" /> LinkedIn
            </a>
          </div>
          
          <div className="contact-info">
            <p><strong><MdEmail /></strong> sonu.insights@gmail.com</p>
            <p><strong>UAE</strong> | +971 556581853</p>
          </div>
        </div>
        
        <div className="hero-visual">
          {/* Abstract geometric animation elements */}
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="glass-panel image-placeholder">
            <img src="/profilepic.png" alt="Profile" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
