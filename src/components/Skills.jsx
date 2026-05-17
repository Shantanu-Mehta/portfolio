import React, { useEffect, useRef } from 'react';
import './Skills.css';
import { skills } from '../data/skills';

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      },
      { threshold: 0.1 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="reveal">
      <h2 className="flicker">Skill.exe</h2>
      
      <div className="skills-container">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="skills-category-window os-window">
            <div className="os-titlebar">
              <span>{category}_Modules</span>
              <div className="os-controls">
                <span className="os-control-dot min"></span>
                <span className="os-control-dot max"></span>
              </div>
            </div>
            
            <div className="os-content skills-grid">
              {items.map((skill, index) => (
                <div key={index} className="skill-tile">
                  <div className="skill-icon">{skill.icon}</div>
                  <span className="skill-name">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
