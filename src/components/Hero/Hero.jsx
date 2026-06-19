import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import NameTag from '../NameTag/NameTag';
import './Hero.css';

const Hero = () => {
  // Staggered animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const words = ["Junior Programmer", "Fresh Graduate", "Happy Coding!"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[currentWordIndex];

    let timer;
    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(word.substring(0, currentText.length - 1));
      }, 50); 
    } else {
      timer = setTimeout(() => {
        setCurrentText(word.substring(0, currentText.length + 1));
      }, 100); 
    }

    if (!isDeleting && currentText === word) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length); // next word
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <motion.div
          className="hero-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="status-badge">
            <span className="status-dot" style={{ backgroundColor: 'green' }}></span>
            AVAILABLE FOR WORK
          </motion.div>

          <motion.div variants={itemVariants} className="hero-title-container">
            <h1 className="hero-title">Frontend</h1>
            <h1 className="hero-title hero-title-secondary">Developer</h1>
          </motion.div>

          <motion.h3 variants={itemVariants} className="hero-subtitle">
            {currentText}<span className="typing-cursor">_</span>
          </motion.h3>

          <motion.p variants={itemVariants} className="hero-description">
            Menciptakan website modern dengan tampilan clean, responsif, dan elegan. Mengubah ide dan desain menjadi pengalaman digital yang menarik dan mudah digunakan.
          </motion.p>

          <motion.div variants={itemVariants} className="skill-tags">
            <span className="skill-tag">React.js</span>
            <span className="skill-tag">Tailwind</span>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-bottom-info">
            <div className="info-line">
              <span className="arrow">↓</span> explore my work below
            </div>
            <div className="info-line">
              <span className="arrow">↗</span> open to full-time & freelance opportunities
            </div>
          </motion.div>
        </motion.div>

        <NameTag />
      </div>
    </section>
  );
};

export default Hero;
