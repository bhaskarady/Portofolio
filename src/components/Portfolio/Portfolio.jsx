import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../lib/supabase';
import './Portfolio.css';

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('Projects');
  const [projects, setProjects] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  const tabs = ['Projects', 'Certificates', 'Tech Stack'];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    
    // Fetch Projects
    const { data: projectsData, error: projectsError } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (!projectsError && projectsData) {
      setProjects(projectsData);
    }

    // Fetch Certificates
    const { data: certsData, error: certsError } = await supabase
      .from('certificates')
      .select('*')
      .order('issue_date', { ascending: false });
      
    if (!certsError && certsData) {
      setCertificates(certsData);
    }
    
    setLoading(false);
  };

  // Animation variants for tab content
  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.1 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="portfolio-content">
        
        <motion.div 
          className="portfolio-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="portfolio-title">Portfolio Showcase</h1>
          <p className="portfolio-subtitle">
            Explore my journey through projects, certifications, and technical expertise.
          </p>
        </motion.div>

        <motion.div 
          className="portfolio-tabs-container"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`portfolio-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </motion.div>

        <div className="portfolio-tab-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="tab-pane"
            >
              {loading ? (
                <div className="loading-state">Loading data...</div>
              ) : (
                <>
                  {activeTab === 'Projects' && (
                    <div className="projects-grid">
                      {projects.length > 0 ? (
                        projects.map((project) => (
                          <motion.div variants={itemVariants} key={project.id} className="project-card">
                            <div className="project-image">
                              <img src={project.image_url} alt={project.title} />
                            </div>
                            <div className="project-info">
                              <h3>{project.title}</h3>
                              <p>{project.description}</p>
                              <div className="project-links">
                                {project.demo_url && <a href={project.demo_url} target="_blank" rel="noreferrer">Live Demo</a>}
                                {project.github_url && <a href={project.github_url} target="_blank" rel="noreferrer">GitHub</a>}
                              </div>
                            </div>
                          </motion.div>
                        ))
                      ) : (
                        <div className="empty-state">Projects coming soon!</div>
                      )}
                    </div>
                  )}  

                  {activeTab === 'Certificates' && (
                    <div className="certificates-grid">
                      {certificates.length > 0 ? (
                        certificates.map((cert) => (
                          <motion.div variants={itemVariants} key={cert.id} className="cert-card">
                            <div className="cert-image">
                              <img src={cert.image_url} alt={cert.title} />
                            </div>
                            <div className="cert-info">
                              <h3>{cert.title}</h3>
                              <p className="cert-issuer">{cert.issuer}</p>
                              <p className="cert-date">{new Date(cert.issue_date).toLocaleDateString()}</p>
                            </div>
                          </motion.div>
                        ))
                      ) : (
                        <div className="empty-state">Certificates coming soon!</div>
                      )}
                    </div>
                  )}

                  {activeTab === 'Tech Stack' && (
                    <div className="empty-state">
                      Tech Stack Content Coming Soon...
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default Portfolio;
