import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: 'Stagiaire Développement Digital – Full Stack',
      company: 'CMC',
      period: '2ème année - Present',
      description: [
        'Participation à des projets web collaboratifs en utilisant HTML, CSS, JavaScript, PHP et MySQL',
        'Conception et gestion de bases de données pour différents projets'
      ]
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3 className="timeline-title">{exp.title}</h3>
                <h4 className="timeline-company">{exp.company}</h4>
                <span className="timeline-period">{exp.period}</span>
                <ul className="timeline-description">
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

