import React, { useEffect, useRef } from 'react';
import './Contact.css';

const Contact = () => {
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
    <section id="contact" ref={sectionRef} className="reveal" style={{ paddingBottom: '150px' }}>
      <h2 className="flicker">Ping_User</h2>
      
      <div className="contact-window os-window">
        <div className="os-titlebar">
          <span>netcat -v contact.sys</span>
          <div className="os-controls">
            <span className="os-control-dot min"></span>
            <span className="os-control-dot max"></span>
            <span className="os-control-dot close"></span>
          </div>
        </div>
        
        <div className="os-content contact-content">
          <p className="terminal-info">Execute direct mail transmission protocol to initiate contact.</p>
          
          <div className="direct-contact" style={{ margin: '30px 0' }}>
            <a href="mailto:shantanumehta27@gmail.com" className="os-btn submit-btn" style={{ padding: '15px 30px', fontSize: '1.4rem' }}>
              &gt; OPEN_MAIL_CLIENT
            </a>
          </div>
          
          <div className="social-links">
            <p>Alternative transmission protocols:</p>
            <div className="social-icons">
              <a href="https://github.com/Shantanu-Mehta" className="social-icon" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/shantanumehta27/" className="social-icon" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
