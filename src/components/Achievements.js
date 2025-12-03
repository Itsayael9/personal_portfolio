import React from 'react';
import './Achievements.css';

const Achievements = () => {
  const achievements = [
    {
      title: 'Application web de gestion de tâches',
      description: 'Développement d\'une application web de gestion de tâches',
      technologies: ['HTML', 'CSS', 'jQuery', 'AJAX']
    },
    {
      title: 'Club Digital Factory 2025',
      description: 'Participation au club Digital Factory 2025 avec un projet Smart Home Assistant (IoT)',
      technologies: ['IoT', 'Smart Home']
    },
    {
      title: 'GitHub Portfolio',
      description: 'Publication de projets sur GitHub et gestion de version avec Git',
      technologies: ['Git', 'GitHub']
    }
  ];

  return (
    <section id="achievements" className="achievements">
      <div className="container">
        <h2 className="section-title">Achievements & Certifications</h2>
        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <div key={index} className="achievement-card">
              <div className="achievement-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                </svg>
              </div>
              <h3 className="achievement-title">{achievement.title}</h3>
              <p className="achievement-description">{achievement.description}</p>
              <div className="achievement-technologies">
                {achievement.technologies.map((tech, idx) => (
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

export default Achievements;

