import React, { useEffect, useRef } from 'react';
import './Experience.css';
import { experience } from '../data/experience';

const Experience = () => {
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
    <section id="experience" ref={sectionRef} className="reveal">
      <h2 className="flicker">System Logs - Timeline</h2>
      
      <div className="timeline-window os-window">
        <div className="os-titlebar">
          <span>syslogd - view log</span>
          <div className="os-controls">
            <span className="os-control-dot min"></span>
            <span className="os-control-dot max"></span>
            <span className="os-control-dot close"></span>
          </div>
        </div>
        
        <div className="os-content timeline-content">
          <div className="timeline">
            {experience.map((item, index) => (
              <div key={item.id} className="timeline-item">
                <div className="timeline-date">[{item.date}]</div>
                <div className="timeline-node"></div>
                <div className="timeline-details">
                  <h3 className="timeline-role">{item.role}</h3>
                  <h4 className="timeline-company">@ {item.company}</h4>
                  <p className="timeline-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
