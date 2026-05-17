import React, { useEffect, useRef } from 'react';
import './About.css';
import profileImg from '../assets/profilephoto.jpg';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      },
      { threshold: 0.2 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="reveal">
      <h2 className="flicker">System Properties</h2>
      
      <div className="about-window os-window">
        <div className="os-titlebar">
          <span>Properties - About.txt</span>
          <div className="os-controls">
            <span className="os-control-dot min"></span>
            <span className="os-control-dot max"></span>
            <span className="os-control-dot close"></span>
          </div>
        </div>
        
        <div className="os-content about-content">
          <div className="avatar-container">
            <div className="avatar-frame">
              <img src={profileImg} alt="Avatar" className="avatar-img" />
            </div>
            <div className="status-indicator">
              <span className="status-dot"></span> ONLINE
            </div>
          </div>
          
          <div className="bio-container">
            <p className="bio-text">
              &gt; User initialized.<br/><br/>
              I am a Full Stack Web Developer specializing in modern, scalable, and responsive web applications using the MERN stack. I focus on building high-performance websites with clean UI, secure backend architecture, and optimized user experience. I am passionate about solving real-world problems through technology and continuously improving my development and cybersecurity skills.
            </p>
            
            <div className="sys-info">
              <div className="info-row">
                <span className="info-label">Location:</span>
                <span className="info-value">Dehradun, India</span>
              </div>
              <div className="info-row">
                <span className="info-label">Email:</span>
                <span className="info-value">shantanumehta27@gmail.com</span>
              </div>
              <div className="info-row">
                <span className="info-label">Status:</span>
                <span className="info-value accent">Available for work</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
