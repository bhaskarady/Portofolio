import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, MessageSquare, Upload, Send, ArrowUpRight } from 'lucide-react';
import { LinkedinIcon, InstagramIcon, YoutubeIcon, GithubIcon, TiktokIcon } from './SocialIcons';
import './Contact.css';

const Contact = () => {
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
    <section id="contact" className="contact-section">
      <div className="contact-content">

        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="contact-title">Contact Me</h1>
          <p className="contact-subtitle">
            Have something in mind? Send a message and let's connect.
          </p>
        </motion.div>

        <motion.div
          className="contact-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={itemVariants} className="contact-card">
            <div>
              <h2 className="card-title">Hubungi Saya</h2>
              <p className="card-description">
                Feel free to reach out if you want to collaborate, discuss ideas, or simply say hello.
              </p>
            </div>

            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="input-group">
                <User className="input-icon" size={20} />
                <input
                  type="text"
                  className="contact-input"
                  placeholder="Your Name"
                />
              </div>
              <div className="input-group">
                <Mail className="input-icon" size={20} />
                <input
                  type="email"
                  className="contact-input"
                  placeholder="Your Email"
                />
              </div>
              <div className="input-group">
                <MessageSquare className="input-icon" size={20} style={{ top: '1.25rem' }} />
                <textarea
                  className="contact-textarea"
                  placeholder="Your Message"
                ></textarea>
              </div>
              <button type="submit" className="contact-btn">
                <Send size={18} />
                Send Message
              </button>
            </form>
            {/* Social Links */}
            <div className="social-container">
              <div className="contact-divider"></div>
              <h3 className="social-title">Connect With Me</h3>
              <div className="social-grid">
                <a href="#" className="social-item social-full">
                  <TiktokIcon className="social-icon" />
                  <div className="social-info">
                    <span className="social-name">Tiktok</span>
                    <span className="social-username">@bhaskaradims</span>
                  </div>
                  <ArrowUpRight className="social-icon-right" size={18} />
                </a>
                
                <a href="#" className="social-item">
                  <InstagramIcon className="social-icon" />
                  <div className="social-info">
                    <span className="social-name">Instagram</span>
                    <span className="social-username">@dimasadyb</span>
                  </div>
                  <ArrowUpRight className="social-icon-right" size={18} />
                </a>

                <a href="#" className="social-item">
                  <YoutubeIcon className="social-icon" />
                  <div className="social-info">
                    <span className="social-name">Youtube</span>
                    <span className="social-username">@youtube</span>
                  </div>
                  <ArrowUpRight className="social-icon-right" size={18} />
                </a>

                <a href="#" className="social-item">
                  <GithubIcon className="social-icon" />
                  <div className="social-info">
                    <span className="social-name">Github</span>
                    <span className="social-username">@github</span>
                  </div>
                  <ArrowUpRight className="social-icon-right" size={18} />
                </a>

                <a href="#" className="social-item">
                  <LinkedinIcon className="social-icon" />
                  <div className="social-info">
                    <span className="social-name">Linkedin</span>
                    <span className="social-username">@linkedin</span>
                  </div>
                  <ArrowUpRight className="social-icon-right" size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Panel: Comments */}
          <motion.div variants={itemVariants} className="comments-card">
            <div>
              <h2 className="card-title">Comments</h2>
              <p className="card-description">
                Leave your thoughts here
              </p>
            </div>

            <form className="comments-form" onSubmit={(e) => e.preventDefault()}>
              <div className="input-group">
                <input
                  type="text"
                  className="contact-input no-icon-input"
                  placeholder="Your Name"
                />
              </div>
              <div className="input-group">
                <textarea
                  className="contact-textarea no-icon-textarea"
                  placeholder="Your Comment"
                ></textarea>
              </div>

              <label className="upload-btn">
                <Upload size={18} />
                Upload Image
                <input type="file" accept="image/*" hidden />
              </label>

              <button type="submit" className="contact-btn post-btn">
                Post Comment
              </button>
            </form>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
