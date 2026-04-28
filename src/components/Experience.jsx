import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      role: "Data Analytics Intern",
      duration: "10 Months Internship",
      company: "Various/Freelance",
      description: [
        "Developed interactive dashboards using Looker Studio, Power BI, and Advanced Excel",
        "Performed data cleaning, transformation, and reporting",
        "Automated KPI reports for performance monitoring",
        "Supported business decision-making through data-driven insights"
      ]
    },
    {
      role: "Intern",
      duration: "12-Week Internship",
      company: "Indian Institute of Information Technology (IIIT), Kottayam",
      description: [
        "Assisted in data analysis and reporting tasks",
        "Gained hands-on exposure to analytics tools and visualization techniques"
      ]
    }
  ];

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <h2>Professional <span className="gradient-text">Experience</span></h2>
        
        <div className="timeline-container">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-panel">
                <div className="exp-header">
                  <h3 className="exp-role">{exp.role}</h3>
                  <span className="exp-duration">
                    <FaCalendarAlt className="inline-icon" /> {exp.duration}
                  </span>
                </div>
                <h4 className="exp-company">
                  <FaBriefcase className="inline-icon" /> {exp.company}
                </h4>
                <ul className="exp-description">
                  {exp.description.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
