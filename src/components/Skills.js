import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Développement Web',
      skills: ['HTML5', 'CSS3', 'Bootstrap']
    },
    {
      category: 'Programmation',
      skills: ['JavaScript (ES6+)', 'Python (OOP)', 'PHP']
    },
    {
      category: 'Bases de données',
      skills: ['MySQL (CRUD, jointures, optimisation)']
    },
    {
      category: 'Frameworks & Outils',
      skills: ['Flask', 'jQuery', 'AJAX']
    },
    {
      category: 'Conception & Analyse',
      skills: ['UML', 'Merise']
    },
    {
      category: 'Versioning',
      skills: ['Git', 'GitHub']
    },
    {
      category: 'UI/UX',
      skills: ['Figma']
    },
    {
      category: 'Sécurité & Bonnes pratiques',
      skills: ['Sensibilisation à la cybersécurité']
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.category}</h3>
              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-item">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

