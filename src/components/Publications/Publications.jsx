import React from 'react';
import './Publications.css';

const Publications = () => {
  return (
    <div className="publications-container">
      <div className="publications-header">
        <h1 className="page-title">Publications</h1>
        <div className="title-underline"></div>
      </div>
      
      <section className="publications-content">
        <div className="container">
          <div className="main-announcement">
            <div className="announcement-card">
              <div className="announcement-icon">
                <i className="fas fa-book-open"></i>
              </div>
              <div className="announcement-content">
                <h2 className="announcement-title">Conference Proceedings</h2>
                <p className="main-text">
                  All Accepted, Registered and Presented e-conference papers will be published 
                  in the proceedings of <strong>ICADISSE-2K25</strong>
                </p>
                <div className="publication-badge">
                  <span className="badge-icon">📚</span>
                  <span className="badge-text">ICADISSE-2K25 Proceedings</span>
                </div>
              </div>
            </div>
          </div>

          <div className="publication-details">
            <div className="details-grid">
              <div className="detail-card">
                <div className="card-icon">✅</div>
                <h3>Accepted Papers</h3>
                <p>Papers that have passed the peer review process and meet the conference quality standards</p>
              </div>
              
              <div className="detail-card">
                <div className="card-icon">📝</div>
                <h3>Registered Papers</h3>
                <p>Papers with completed registration and payment process by the authors</p>
              </div>
              
              <div className="detail-card">
                <div className="card-icon">🎤</div>
                <h3>Presented Papers</h3>
                <p>Papers that were successfully presented during the e-conference sessions</p>
              </div>
            </div>
          </div>

          <div className="publication-info">
            <div className="info-section">
              <h3 className="section-title">Publication Guidelines</h3>
              <div className="guidelines-list">
                <div className="guideline-item">
                  <span className="guideline-number">1</span>
                  <div className="guideline-content">
                    <h4>Quality Assurance</h4>
                    <p>All papers undergo rigorous peer review to ensure high academic standards</p>
                  </div>
                </div>
                
                <div className="guideline-item">
                  <span className="guideline-number">2</span>
                  <div className="guideline-content">
                    <h4>Registration Requirement</h4>
                    <p>Authors must complete the registration process for their papers to be included</p>
                  </div>
                </div>
                
                <div className="guideline-item">
                  <span className="guideline-number">3</span>
                  <div className="guideline-content">
                    <h4>Presentation Mandatory</h4>
                    <p>Papers must be presented during the conference to qualify for publication</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="conference-details">
            <div className="conference-card">
              <div className="conference-header">
                <h3>ICADISSE - 2K25</h3>
                <p className="conference-full-name">
                  National Conference on AI-Driven Innovations for 
Smart and Sustainable Engineering 
                </p>
              </div>
              <div className="conference-info">
                <div className="info-item">
                  <span className="info-label">Proceedings:</span>
                  <span className="info-value">Digital Publication</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Format:</span>
                  <span className="info-value">E-Conference</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Publication:</span>
                  <span className="info-value">Post-Conference</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-section">
            <div className="contact-card">
              <h4>Publication Inquiries</h4>
              <p>For questions regarding publication status, proceedings, or submission guidelines, please contact our editorial team.</p>
              <div className="contact-buttons">
                <button className="contact-btn primary">
                  <span>Contact Editorial Team</span>
                  <i className="fas fa-envelope"></i>
                </button>
                <button className="contact-btn secondary">
                  <span>Download Guidelines</span>
                  <i className="fas fa-download"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Publications;