import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, X } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import './Certificates.css';

// Set up PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [thumbnails, setThumbnails] = useState({});

  // List of certificates
  const certificates = [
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

  // Generate thumbnail from PDF
  useEffect(() => {
    const generateThumbnails = async () => {
      const thumbs = {};
      
      for (const cert of certificates) {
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

    generateThumbnails();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="certificates" className="certificates-section">
      <div className="certificates-container">
        <motion.div
          className="certificates-header"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="certificates-title">Certificates & Achievements</h2>
          <p className="certificates-subtitle">
            Professional certifications and achievements in my learning journey
          </p>
        </motion.div>

        <motion.div
          className="certificates-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {certificates.map((cert) => (
            <motion.div
              key={cert.id}
              className="certificate-card"
              variants={itemVariants}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedCert(cert)}
            >
              <div className="cert-thumbnail">
                {thumbnails[cert.id] ? (
                  <img 
                    src={thumbnails[cert.id]} 
                    alt={cert.name}
                    className="cert-image"
                  />
                ) : (
                  <div className="cert-loading">
                    <FileText size={32} />
                    <span>Loading...</span>
                  </div>
                )}
              </div>
              <div className="cert-content">
                <h3 className="cert-name">{cert.name}</h3>
                <span className="cert-category">{cert.category}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal for PDF Preview */}
      {selectedCert && (
        <motion.div
          className="certificate-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedCert(null)}
        >
          <motion.div
            className="certificate-modal"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>{selectedCert.name}</h3>
              <button
                className="modal-close"
                onClick={() => setSelectedCert(null)}
              >
                <X size={24} />
              </button>
            </div>

            <div className="modal-content">
              <iframe
                src={`/certificates/${selectedCert.file}`}
                title={selectedCert.name}
                className="pdf-viewer"
              ></iframe>
            </div>

            <div className="modal-footer">
              <a
                href={`/certificates/${selectedCert.file}`}
                download
                className="btn-download"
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

export default Certificates;
