import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/templates.css';

function TemplatesPage() {
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const templates = [
    {
      id: 1,
      name: 'Modern',
      description: 'Sleek and professional with a contemporary design'
    },
    {
      id: 2,
      name: 'Classic',
      description: 'Traditional layout perfect for corporate jobs'
    },
    {
      id: 3,
      name: 'Minimal',
      description: 'Clean and simple design focusing on content'
    },
    {
      id: 4,
      name: 'Creative',
      description: 'Stand out with unique visual elements'
    },
    {
      id: 5,
      name: 'Executive',
      description: 'Professional design for senior positions'
    },
    {
      id: 6,
      name: 'Technical',
      description: 'Ideal for IT and engineering roles'
    }
  ];

  const handleUseTemplate = (template) => {
    console.log('Selected template:', template.name);
    setSelectedTemplate(template.id);
  };

  return (
    <div className="templates-page">
      <Navbar />

      <section className="templates-header">
        <h1>Choose Your Resume Template</h1>
        <p>Select a template to start building your resume</p>
      </section>

      <section className="templates-grid-section">
        <div className="templates-grid">
          {templates.map((template) => (
            <div 
              className={`template-card ${selectedTemplate === template.id ? 'selected' : ''}`}
              key={template.id}
              onClick={() => handleUseTemplate(template)}
            >
              <div className="template-preview">
                <div className="resume-preview">
                  <div className="resume-sidebar"></div>
                  <div className="resume-content">
                    <div className="resume-line heading"></div>
                    <div className="resume-line name"></div>
                    <div className="resume-line subtitle"></div>
                    <div className="resume-line"></div>
                    <div className="resume-line"></div>
                    <div className="resume-line short"></div>
                    <div className="resume-section">
                      <div className="resume-line section-title"></div>
                      <div className="resume-line"></div>
                      <div className="resume-line"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="template-info">
                <h3>{template.name}</h3>
                <p>{template.description}</p>
                <button 
                  className="use-template-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUseTemplate(template);
                  }}
                >
                  Use Template
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="templates-cta">
        <h2>Ready to Build Your Resume?</h2>
        <p>Start creating your professional resume today</p>
        <button className="cta-button">Start Building Now</button>
      </section>

      <Footer />
    </div>
  );
}

export default TemplatesPage;
