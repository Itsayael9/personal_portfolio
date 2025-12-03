import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-description">
              Étudiante en développement Full-Stack à CMC, dotée de solides compétences en HTML, CSS, 
              JavaScript, PHP, MySQL, Bootstrap et Python (OOP), ainsi qu'en conception et gestion de 
              bases de données. Familiarisée avec l'approche Agile et les méthodes collaboratives, je 
              suis passionnée par le développement web et la cybersécurité et souhaite effectuer un 
              stage afin de renforcer et mettre en pratique mes compétences techniques dans un 
              environnement professionnel.
            </p>
            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">🎓</div>
                <div>
                  <h3>Full-Stack Development</h3>
                  <p>Étudiante à CMC en 2ème année</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">💻</div>
                <div>
                  <h3>Web Development</h3>
                  <p>Passionnée par le développement web</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">🔒</div>
                <div>
                  <h3>Cybersécurité</h3>
                  <p>Intéressée par la sécurité informatique</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">🤝</div>
                <div>
                  <h3>Agile Methods</h3>
                  <p>Familiarisée avec les méthodes collaboratives</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

