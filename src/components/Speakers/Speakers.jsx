import React from 'react';
import './Speakers.css';

const Speakers = () => {
  return (
    <div className="speakers-container">
      <div className="speakers-header">
        <h1 className="page-title">Keynote Speakers</h1>
        <div className="title-underline"></div>
      </div>
      
      <section className="speakers-content">
        <div className="container">
          <div className="speakers-announcement">
            <div className="announcement-card">
              <div className="announcement-icon">
                <i className="fas fa-microphone"></i>
              </div>
              <div className="announcement-content">
                <h2 className="announcement-title">Stay Tuned!</h2>
                <p className="announcement-text">
                  Our distinguished speakers list is being updated soon. 
                  We are excited to announce renowned experts and thought leaders 
                  who will be sharing their insights at ICACTEA 2025.
                </p>
                <div className="update-notice">
                  <span className="notice-icon">📢</span>
                  <span className="notice-text">Speakers list is updated soon</span>
                </div>
              </div>
            </div>
          </div>

          <div className="speakers-preview">
            <h3 className="preview-title">What to Expect</h3>
            <div className="preview-grid">
              <div className="preview-item">
                <div className="preview-icon">🎯</div>
                <h4>Expert Insights</h4>
                <p>Industry leaders sharing cutting-edge research and innovations</p>
              </div>
              <div className="preview-item">
                <div className="preview-icon">🔬</div>
                <h4>Research Excellence</h4>
                <p>Latest developments in algorithms and computational theory</p>
              </div>
              <div className="preview-item">
                <div className="preview-icon">🌟</div>
                <h4>Inspiring Sessions</h4>
                <p>Motivational talks from accomplished professionals</p>
              </div>
              <div className="preview-item">
                <div className="preview-icon">💡</div>
                <h4>Future Trends</h4>
                <p>Emerging technologies and their engineering applications</p>
              </div>
            </div>
          </div>

          <div className="contact-info">
            <div className="contact-card">
              <h4>For Speaker Inquiries</h4>
              <p>If you have any questions about our keynote speakers or would like to suggest a speaker, please contact our organizing committee.</p>
              <button className="contact-btn">
                <span>Contact Organizers</span>
                <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Speakers;