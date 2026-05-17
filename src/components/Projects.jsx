import React, { useEffect, useRef } from 'react';
import './Projects.css';
import { projects } from '../data/projects';

const Projects = () => {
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
    <section id="projects" ref={sectionRef} className="reveal">
      <h2 className="flicker">/var/www/projects</h2>
      
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-window os-window">
            <div className="os-titlebar">
              <span>{project.title}.exe</span>
              <div className="os-controls">
                <span className="os-control-dot min"></span>
                <span className="os-control-dot max"></span>
                <span className="os-control-dot close"></span>
              </div>
            </div>
            
            <div className="os-content project-content">
              <div className="project-img-container">
                <img src={project.image} alt={project.title} className="project-img" />
              </div>
              
              <div className="project-info">
                <p className="project-desc">{project.description}</p>
                
                <div className="project-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="tag-chip">[{tag}]</span>
                  ))}
                </div>
                
                <div className="project-links">
                  {project.liveLink && (
                    <a href={project.liveLink} className="os-btn" target="_blank" rel="noreferrer">&gt; RUN</a>
                  )}
                  {project.githubLink && (
                    <a href={project.githubLink} className="os-btn" target="_blank" rel="noreferrer">&gt; SRC</a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
