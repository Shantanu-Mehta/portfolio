import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setBooting(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {booting && (
        <div className="boot-screen boot-sequence">
          <div className="boot-text">
            <p>OS Loading...</p>
            <p>Initializing core components [OK]</p>
            <p>Loading Y2K UI Interface [OK]</p>
            <p>Welcome to the System.</p>
          </div>
        </div>
      )}
      
      <section id="home" className="hero-section">
        <div className="hero-content reveal active">
          <div className="terminal-window os-window">
            <div className="os-titlebar">
              <span>C:\System\Users\Guest&gt;</span>
              <div className="os-controls">
                <span className="os-control-dot min"></span>
                <span className="os-control-dot max"></span>
                <span className="os-control-dot close"></span>
              </div>
            </div>
            <div className="os-content hero-terminal-content">
              <p className="command-line">&gt; whoami</p>
              <h1 className="hero-title flicker">
                <span className="typewriter">SHANTANU MEHTA</span><span className="blink-cursor">_</span>
              </h1>
              <p className="hero-subtitle">Full Stack Developer & Cybersecurity Enthusiast</p>
              <div className="hero-actions">
                <a href="#about" className="os-btn">&gt; ENTER PORTFOLIO</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
