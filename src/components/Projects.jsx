import { FaGithub, FaExternalLinkAlt, FaChartPie, FaSatellite } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "Financial Statement Analysis",
      icon: <FaChartPie className="project-icon" />,
      description: "Designed dynamic financial dashboard using Google Looker Studio integrating Google Sheets data. Focused on automated reporting and clean data visualization.",
      tech: ["Looker Studio", "Google Sheets", "Data Visualization", "Financial Analysis"],
      highlights: [
        "Integrated income, expenses, GST, TDS, and cash flow data",
        "Implemented interactive filters and real-time reporting",
        "Automated financial KPI tracking"
      ],
      link: "#", // Placeholder
      github: "#" // Placeholder
    },
    {
      title: "Flooding Damage Detection from Post-Hurricane Satellite Imagery",
      icon: <FaSatellite className="project-icon" />,
      description: "Applied Convolutional Neural Networks (CNN) for image classification to detect flood damage from satellite imagery, gaining experience in computer vision.",
      tech: ["Python", "CNN", "Deep Learning", "Computer Vision", "Scikit-Learn"],
      highlights: [
        "Preprocessed and labeled satellite imagery datasets",
        "Trained CNN models for accurate image classification",
        "Evaluated model performance using accuracy, precision, and recall metrics"
      ],
      link: "#",
      github: "#"
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2>Featured <span className="gradient-text">Projects</span></h2>
        <p className="section-description">
          A selection of my recent work in data visualization, business intelligence, and machine learning.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass-panel">
              <div className="project-header">
                <div className="project-icon-wrapper">
                  {project.icon}
                </div>
                <div className="project-links">
                  <a href={project.github} className="icon-link" aria-label="GitHub Repository">
                    <FaGithub />
                  </a>
                  <a href={project.link} className="icon-link" aria-label="Live Demo">
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
              
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="project-metrics">
                <ul>
                  {project.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="project-tech">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
