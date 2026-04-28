import { FaLinkedinIn } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2 className="gradient-text">Sonu M B</h2>
            <p className="footer-role">Data Analyst | Business Intelligence</p>
          </div>
          
          <div className="footer-links">
            <a href="mailto:sonu.insights@gmail.com" className="footer-link">
              <MdEmail className="footer-icon" /> sonu.insights@gmail.com
            </a>
            <a href="https://linkedin.com/in/" className="footer-link" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn className="footer-icon" /> LinkedIn
            </a>
            <p className="footer-location">UAE | +971 556581853</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Sonu M B. All Rights Reserved.</p>
          <div className="back-to-top">
            <a href="#home">Back to Top &uarr;</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
