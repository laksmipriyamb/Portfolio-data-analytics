import { 
  SiPython, 
  SiR, 
  SiMysql, 
  SiPandas,
  SiScikitlearn,
  SiTensorflow
} from 'react-icons/si';
import { FaChartBar, FaBrain, FaDatabase, FaServer, FaChartPie, FaCloud, FaFileExcel } from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Data Visualization & BI",
      icon: <FaChartBar className="category-icon text-pink" />,
      skills: [
        { name: "Power BI", icon: <FaChartBar color="#F2C811" /> },
        { name: "Tableau", icon: <FaChartPie color="#E97627" /> },
        { name: "Looker Studio", icon: <FaCloud color="#4285F4" /> },
        { name: "Advanced Excel", icon: <FaFileExcel color="#217346" /> }
      ]
    },
    {
      title: "Machine Learning & AI",
      icon: <FaBrain className="category-icon text-violet" />,
      skills: [
        { name: "Python", icon: <SiPython color="#3776AB" /> },
        { name: "R", icon: <SiR color="#276DC3" /> },
        { name: "Scikit-Learn", icon: <SiScikitlearn color="#F7931E" /> },
        { name: "TensorFlow", icon: <SiTensorflow color="#FF6F00" /> },
        { name: "Predictive Modeling", icon: <FaBrain color="#8b5cf6" /> },
        { name: "Computer Vision", icon: <FaBrain color="#8b5cf6" /> }
      ]
    },
    {
      title: "Data Processing & DB",
      icon: <FaDatabase className="category-icon text-blue" />,
      skills: [
        { name: "SQL", icon: <SiMysql color="#4479A1" /> },
        { name: "Data Cleaning", icon: <SiPandas color="#150458" /> },
        { name: "ETL Processes", icon: <FaDatabase color="#3b82f6" /> },
      ]
    },
    {
      title: "Other Domains",
      icon: <FaServer className="category-icon text-green" />,
      skills: [
        { name: "Financial Data Analysis", icon: <FaChartBar color="#10b981" /> },
        { name: "Cloud Fundamentals", icon: <FaCloud color="#4285F4" /> },
        { name: "Big Data Basics", icon: <FaServer color="#6ee7b7" /> }
      ]
    }
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2>Core <span className="gradient-text">Competencies</span></h2>
        <p className="section-description">
          A comprehensive overview of my technical toolkit, ranging from data visualization and 
          database management to advanced machine learning and statistical modeling.
        </p>

        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-card glass-panel">
              <div className="skill-card-header">
                {category.icon}
                <h3>{category.title}</h3>
              </div>
              <ul className="skill-list">
                {category.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="skill-item">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
