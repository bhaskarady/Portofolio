import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'portfolio', 'contact'];
      const scrollPos = window.scrollY + (window.innerHeight / 2);

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && scrollPos >= section.offsetTop) {
          setActiveSection(sections[i]);
          return;
        }
      }
      
      // Fallback
      setActiveSection('home');
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      className="navbar-container"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
    >
      <div className="navbar">
        <div className="navbar-logo">dimas.dev</div>
        <ul className="navbar-links">
          <li className={activeSection === 'home' ? 'active' : ''}>
            <a href="#home" onClick={() => setActiveSection('home')}>Home</a>
          </li>
          <li className={activeSection === 'about' ? 'active' : ''}>
            <a href="#about" onClick={() => setActiveSection('about')}>About</a>
          </li>
          <li className={activeSection === 'portfolio' ? 'active' : ''}>
            <a href="#portfolio" onClick={() => setActiveSection('portfolio')}>Portfolio</a>
          </li>
          <li className={activeSection === 'contact' ? 'active' : ''}>
            <a href="#contact" onClick={() => setActiveSection('contact')}>Contact</a>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
