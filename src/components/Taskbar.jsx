import React, { useState, useEffect } from 'react';
import './Taskbar.css';

const Taskbar = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const navLinks = [
    { name: 'Start', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Log', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <div className="taskbar">
      <div className="taskbar-left">
        <a href="#home" className="start-btn">
          <span className="os-logo">✦</span> OS.Y2K
        </a>
      </div>
      
      <div className="taskbar-center">
        {navLinks.map((link, index) => (
          <a key={index} href={link.href} className="taskbar-item">
            {link.name}
          </a>
        ))}
      </div>
      
      <div className="taskbar-right">
        <div className="system-tray">
          <span className="tray-icon network-icon">
            <span className="bar b1"></span>
            <span className="bar b2"></span>
            <span className="bar b3"></span>
          </span>
          <span className="clock">{formatTime(time)}</span>
        </div>
      </div>
    </div>
  );
};

export default Taskbar;
