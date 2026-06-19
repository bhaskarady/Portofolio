import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('projects');
  const navigate = useNavigate();
  
  // States for Projects
  const [projectData, setProjectData] = useState({
    title: '', description: '', image_url: '', demo_url: '', github_url: ''
  });
  
  // States for Certificates
  const [certData, setCertData] = useState({
    title: '', issuer: '', image_url: '', issue_date: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    const { error } = await supabase.from('projects').insert([projectData]);
    
    if (error) {
      setMessage(`Error: ${error.message}`);
    } else {
      setMessage('Project berhasil ditambahkan!');
      setProjectData({ title: '', description: '', image_url: '', demo_url: '', github_url: '' });
    }
    setLoading(false);
  };

  const handleCertSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    const { error } = await supabase.from('certificates').insert([certData]);
    
    if (error) {
      setMessage(`Error: ${error.message}`);
    } else {
      setMessage('Sertifikat berhasil ditambahkan!');
      setCertData({ title: '', issuer: '', image_url: '', issue_date: '' });
    }
    setLoading(false);
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <div className="admin-header-actions">
          <button onClick={() => navigate('/')} className="back-btn">Kembali ke Portfolio</button>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </div>

      <div className="admin-tabs">
        <button 
          className={activeTab === 'projects' ? 'active' : ''} 
          onClick={() => setActiveTab('projects')}
        >
          Tambah Project
        </button>
        <button 
          className={activeTab === 'certificates' ? 'active' : ''} 
          onClick={() => setActiveTab('certificates')}
        >
          Tambah Sertifikat
        </button>
      </div>

      <div className="admin-content">
        {message && <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>{message}</div>}

        {activeTab === 'projects' ? (
          <form onSubmit={handleProjectSubmit} className="admin-form">
            <div className="form-group">
              <label>Judul Project *</label>
              <input type="text" required value={projectData.title} onChange={e => setProjectData({...projectData, title: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Deskripsi *</label>
              <textarea required rows="4" value={projectData.description} onChange={e => setProjectData({...projectData, description: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Image URL *</label>
              <input type="url" required value={projectData.image_url} onChange={e => setProjectData({...projectData, image_url: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Demo URL</label>
              <input type="url" value={projectData.demo_url} onChange={e => setProjectData({...projectData, demo_url: e.target.value})} />
            </div>
            <div className="form-group">
              <label>GitHub URL</label>
              <input type="url" value={projectData.github_url} onChange={e => setProjectData({...projectData, github_url: e.target.value})} />
            </div>
            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? 'Menyimpan...' : 'Simpan Project'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleCertSubmit} className="admin-form">
            <div className="form-group">
              <label>Judul Sertifikat *</label>
              <input type="text" required value={certData.title} onChange={e => setCertData({...certData, title: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Penerbit (Issuer) *</label>
              <input type="text" required value={certData.issuer} onChange={e => setCertData({...certData, issuer: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Image URL *</label>
              <input type="url" required value={certData.image_url} onChange={e => setCertData({...certData, image_url: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Tanggal Rilis *</label>
              <input type="date" required value={certData.issue_date} onChange={e => setCertData({...certData, issue_date: e.target.value})} />
            </div>
            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? 'Menyimpan...' : 'Simpan Sertifikat'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
