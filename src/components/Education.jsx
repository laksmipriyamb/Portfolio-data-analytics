import { FaGraduationCap, FaUniversity, FaCertificate } from 'react-icons/fa';
import './Education.css';

const Education = () => {
  const certifications = [
    "Google Data Analytics Professional Certificate (Google)",
    "Cloud Computing \u2013 NPTEL",
    "HR Analytics \u2013 NPTEL",
    "Introduction to Internet of Things \u2013 NPTEL",
    "Data Science & Artificial Intelligence \u2013 NSDC (Skill India)",
    "Python and Django \u2013 NSDC (Skill India)",
    "The Complete Python Bootcamp \u2013 Udemy",
    "International Online Workshop on Data Visualization & Analytics \u2013 Marian College",
    "Faculty Development Program on NLP \u2013 ICFOSS",
    "10 Months Internship Certification in Data Visualization & Analysis"
  ];

  return (
    <section id="education" className="section education-section">
      <div className="container">
        <div className="ed-cert-grid">
          
          {/* Education Column */}
          <div className="education-col">
            <h2><span className="gradient-text">Education</span></h2>
            
            <div className="edu-card glass-panel">
              <div className="edu-icon-container">
                <FaGraduationCap className="edu-icon" />
              </div>
              <div className="edu-content">
                <h3 className="degree">Master of Science (M.Sc.) in Data Analytics</h3>
                <h4 className="university">
                  <FaUniversity className="inline-icon" /> 
                  St. Joseph\u2019s College (Autonomous), Irinjalakuda
                </h4>
                <p className="board">University of Calicut</p>
                <div className="year-badge">2023 \u2013 2025</div>
              </div>
            </div>
          </div>

          {/* Certifications Column */}
          <div className="cert-col">
            <h2><span className="gradient-text">Certifications</span></h2>
            
            <div className="cert-card glass-panel">
              <ul className="cert-list">
                {certifications.map((cert, index) => (
                  <li key={index} className="cert-item">
                    <FaCertificate className="cert-bullet" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Education;
