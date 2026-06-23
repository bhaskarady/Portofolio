import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import * as pdfjsLib from 'pdfjs-dist';
import './Portfolio.css';

// Set up PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('Projects');
  const [projects, setProjects] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [thumbnails, setThumbnails] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState(null);

  const tabs = ['Projects', 'Certificates', 'Tech Stack'];

  // Static certificate list
  const certificateList = [
    {
      id: 1,
      name: 'Codepolitan - Certificate Detail',
      file: 'Certificate Detail - CODEPOLITAN.pdf',
      category: 'Web Development'
    },
    {
      id: 2,
      name: 'SC Data Science and Analysis',
      file: 'Dimas Ady Bhaskara_E-Certificate SC Data Science and Analysis Agustus 2025.pdf',
      category: 'Data Science'
    },
    {
      id: 3,
      name: 'Surat Keterangan PKL (Internship)',
      file: 'SURAT KETERANGAN PKL_DIMAS ADY BHASKARA.pdf',
      category: 'Internship'
    },
    {
      id: 4,
      name: 'Unity Essentials Pathway',
      file: 'UnityEssentialsPathway_Badge20250107-26-fa9nd4.pdf',
      category: 'Game Development'
    },
    {
      id: 5,
      name: 'Wadhwani Foundation - Certificate 1',
      file: 'Wadhwani Foundation Certificate - 696d7cc246fe33deea4d48d7.pdf',
      category: 'Foundation'
    },
    {
      id: 6,
      name: 'Wadhwani Foundation - Certificate 2',
      file: 'Wadhwani Foundation Certificate - 696d981b46fe33deea4e1cc9.pdf',
      category: 'Foundation'
    },
    {
      id: 7,
      name: 'Wadhwani Foundation - Certificate 3',
      file: 'Wadhwani Foundation Certificate - 697847bf46fe33deea870e7f.pdf',
      category: 'Foundation'
    },
    {
      id: 8,
      name: 'Wadhwani Foundation - Certificate 4',
      file: 'Wadhwani Foundation Certificate - 697847bf46fe33deea870e81.pdf',
      category: 'Foundation'
    },
    {
      id: 9,
      name: 'Wadhwani Foundation - Certificate 5',
      file: 'Wadhwani Foundation Certificate - 697847bf46fe33deea870e85.pdf',
      category: 'Foundation'
    },
    {
      id: 10,
      name: 'Wadhwani Foundation - Certificate 6',
      file: 'Wadhwani Foundation Certificate - 697847bf46fe33deea870e89.pdf',
      category: 'Foundation'
    },
    {
      id: 11,
      name: 'Wadhwani Foundation - Certificate 7',
      file: 'Wadhwani Foundation Certificate - 697847bf46fe33deea99dab1.pdf',
      category: 'Foundation'
    },
    {
      id: 12,
      name: 'Wadhwani Foundation - Certificate 8',
      file: 'Wadhwani Foundation Certificate - 697c7b9e46fe33deea99dab5.pdf',
      category: 'Foundation'
    },
    {
      id: 13,
      name: 'Wadhwani Foundation - Certificate 9',
      file: 'Wadhwani Foundation Certificate - 697c7b9e46fe33deea99dab9.pdf',
      category: 'Foundation'
    },
    {
      id: 14,
      name: 'Wadhwani Foundation - Certificate 10',
      file: 'Wadhwani Foundation Certificate - 697847c046fe33deea870e8d.pdf',
      category: 'Foundation'
    }
  ];

  useEffect(() => {
    fetchData();
    generateThumbnails();
  }, []);

  // Generate PDF thumbnails
  const generateThumbnails = async () => {
    const thumbs = {};
    
    for (const cert of certificateList) {
      try {
        const pdf = await pdfjsLib.getDocument(`/certificates/${cert.file}`).promise;
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 0.5 });
        
        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        
        const context = canvas.getContext('2d');
        await page.render({ canvasContext: context, viewport }).promise;
        
        thumbs[cert.id] = canvas.toDataURL('image/png');
      } catch (error) {
        console.error(`Failed to generate thumbnail for ${cert.name}:`, error);
      }
    }
    
    setThumbnails(thumbs);
  };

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
                      {certificateList.length > 0 ? (
                        certificateList.map((cert) => (
                          <motion.div 
                            variants={itemVariants} 
                            key={cert.id} 
                            className="cert-card"
                            onClick={() => setSelectedCert(cert)}
                          >
                            <div className="cert-image">
                              {thumbnails[cert.id] ? (
                                <img src={thumbnails[cert.id]} alt={cert.name} />
                              ) : (
                                <div className="cert-loading">Loading...</div>
                              )}
                            </div>
                            <div className="cert-info">
                              <h3>{cert.name}</h3>
                              <p className="cert-issuer">{cert.category}</p>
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

      {/* Certificate PDF Modal */}
      {selectedCert && (
        <motion.div
          className="cert-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedCert(null)}
        >
          <motion.div
            className="cert-modal"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cert-modal-header">
              <h3>{selectedCert.name}</h3>
              <button
                className="cert-modal-close"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedCert(null);
                }}
                type="button"
              >
                <X size={24} />
              </button>
            </div>

            <div className="cert-modal-content">
              <iframe
                src={`/certificates/${selectedCert.file}`}
                title={selectedCert.name}
                className="cert-pdf-viewer"
              ></iframe>
            </div>

            <div className="cert-modal-footer">
              <a
                href={`/certificates/${selectedCert.file}`}
                download
                className="cert-btn-download"
              >
                <Download size={18} />
                Download PDF
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Portfolio;
