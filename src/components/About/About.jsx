import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowUpRight, Code2, Award, Globe } from 'lucide-react';
import aboutPhoto from '../../assets/profile/about.jpeg';
import './About.css';

const About = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="about" className="about-section">
      <div className="about-content">
        <motion.div 
          className="about-top"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Left Side: Text Content */}
          <div className="about-left">
            <motion.div variants={itemVariants} className="about-label">
              ABOUT ME
            </motion.div>

            <motion.div variants={itemVariants} className="about-title">
              <h1>Dimas Ady</h1>
              <h1 className="about-title-secondary">Bhaskara</h1>
            </motion.div>

            <motion.p variants={itemVariants} className="about-description">
              Fresh Graduate  from SMK Wikrama Bogor Rekayasa Perangkat Lunak lulusan 2026 dengan passion di bidang frontend development dan UI modern. Berfokus pada pembuatan website clean, responsif, dan visual yang kuat untuk menghadirkan pengalaman digital yang optimal.
            </motion.p>

            <motion.div variants={itemVariants} className="about-quote">
              "Turning ideas into clean, modern, and meaningful digital experiences."
            </motion.div>

            <motion.div variants={itemVariants} className="about-buttons">
              <a href="/Cv.pdf" download className="btn-primary">
                <FileText size={18} />
                Download CV
              </a>
              <button className="btn-secondary">
                <ArrowUpRight size={18} />
                View Projects
              </button>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="about-right">
            <div className="profile-image-container">
              <div className="profile-glow"></div>
              <img 
                src={aboutPhoto} 
                alt="Dimas Ady Bhaskara" 
                className="profile-image" 
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Side: Stats Cards */}
        <motion.div 
          className="about-bottom"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants} className="stat-card">
            <div className="stat-card-top">
              <Code2 size={24} className="stat-icon" />
              <span className="stat-number">1</span>
            </div>
            <div className="stat-card-bottom">
              <span className="stat-label">PROJECTS</span>
              <ArrowUpRight size={16} className="stat-arrow" />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="stat-card">
            <div className="stat-card-top">
              <Award size={24} className="stat-icon" />
              <span className="stat-number">1</span>
            </div>
            <div className="stat-card-bottom">
              <span className="stat-label">CERTIFICATES</span>
              <ArrowUpRight size={16} className="stat-arrow" />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="stat-card">
            <div className="stat-card-top">
              <Globe size={24} className="stat-icon" />
              <span className="stat-number">2</span>
            </div>
            <div className="stat-card-bottom">
              <span className="stat-label">COMPLETED WORKS</span>
              <ArrowUpRight size={16} className="stat-arrow" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
