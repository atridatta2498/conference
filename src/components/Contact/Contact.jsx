import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="contact-section py-lg-5" id="contact">
      <div className="container">
        <div className="text-center">
          <br />
          <h4 className="section-title">Contact Us</h4>
          <span className="sub-title"></span>
        </div>
        
        <div className="contact-content">
          <div className="contact-info-grid">
            {/* Conference Coordinator */}
            <div className="contact-card coordinator-info">
              <h3 className="card-title">Conference Coordinator</h3>
              <div className="coordinator-details">
                <div className="coordinator-name">
                  <h4>Dr. V Srinivasa Naresh</h4>
                  <p>Coordinator, NCDECT2023<br />Dean Research and Development</p>
                </div>
                
                <div className="info-item">
                  <div className="info-icon">📍</div>
                  <div className="info-details">
                    <h4>Address</h4>
                    <p>Sri Vasavi Engineering College(A)<br />Pedatadepalli, Tadepalligudem<br />Andhra Pradesh, India - 534101</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon">📧</div>
                  <div className="info-details">
                    <h4>Email ID</h4>
                    <p><a href="mailto:ncdect2023@srivasaviengg.ac.in">ncdect2023@srivasaviengg.ac.in</a></p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon">📞</div>
                  <div className="info-details">
                    <h4>Contact Numbers</h4>
                    <p>+91 9443944575<br />+91 9985846009<br />+91 9491556014</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Conference Information */}
            
            <div className="contact-card coordinator-info">
              <h3 className="card-title">Conference Information</h3>
              <div className="coordinator-details">
                               <div className="info-item">
                  <div className="info-item">
                  <div className="info-icon">📅</div>
                  <div className="info-details">
                    <h4>Conference Dates</h4>
                    <p>April 4th & 5th, 2025</p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">📍</div>
                  <div className="info-details">
                    <h4>Venue</h4>
                    <p>Sri Vasavi Engineering College<br />Tadepalligudem, Andhra Pradesh<br />India - 534101</p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">🎯</div>
                  <div className="info-details">
                    <h4>Mode</h4>
                    <p>Hybrid (Physical + Virtual)</p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">📚</div>
                  <div className="info-details">
                    <h4>Event Type</h4>
                    <p>National Conference on Data Engineering and Communication Technology</p>
                  </div>
                </div>
              </div>
              </div>
            </div>
            
            {/* Additional Contact */}
            <div className="contact-card additional-contact">
              <h3 className="card-title">Additional Information</h3>
              <div className="additional-info-content">
                <div className="info-item">
                  <div className="info-icon">🏛️</div>
                  <div className="info-details">
                    <h4>Institution</h4>
                    <p>Sri Vasavi Engineering College (Autonomous)</p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">🌐</div>
                  <div className="info-details">
                    <h4>Website</h4>
                    <p><a href="https://srivasaviengg.ac.in/" target="_blank" rel="noopener noreferrer">www.srivasaviengg.ac.in</a></p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">📞</div>
                  <div className="info-details">
                    <h4>Contact Support</h4>
                    <p>For technical support or queries<br />Email: support@icactea2025.org</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-container">
            <div className="form-header">
              <h3>Send us a Message</h3>
              <p>Have a question about ICACTEA-2025? We'd love to hear from you!</p>
            </div>
            
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email address"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="submission">Paper Submission</option>
                  <option value="registration">Registration</option>
                  <option value="venue">Venue & Accommodation</option>
                  <option value="sponsorship">Sponsorship</option>
                  <option value="technical">Technical Support</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  placeholder="Write your message here..."
                ></textarea>
              </div>
              
              <div className="form-submit">
                <button type="submit" className="btn-submit-contact">
                  Send Message
                </button>
              </div>
            </form>
          </div>

          {/* Quick Links */}
          <div className="quick-links-section">
            <h3 className="section-subtitle">Quick Links</h3>
            <div className="quick-links-grid">
              <div className="quick-link-item">
                <div className="quick-link-icon">📋</div>
                <h4>Submission Guidelines</h4>
                <p>Complete guidelines for paper submission and formatting requirements.</p>
                <button className="btn-quick-link">View Guidelines</button>
              </div>
              
              <div className="quick-link-item">
                <div className="quick-link-icon">📅</div>
                <h4>Important Dates</h4>
                <p>Key dates for paper submission, review, and conference schedule.</p>
                <button className="btn-quick-link">View Dates</button>
              </div>
              
              <div className="quick-link-item">
                <div className="quick-link-icon">🎯</div>
                <h4>Registration</h4>
                <p>Conference registration information and early bird discounts.</p>
                <button className="btn-quick-link">Register Now</button>
              </div>
              
              <div className="quick-link-item">
                <div className="quick-link-icon">📍</div>
                <h4>Travel & Stay</h4>
                <p>Information about venue location, transportation, and accommodation.</p>
                <button className="btn-quick-link">Plan Visit</button>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="map-section">
            <h3 className="section-subtitle">Find Us</h3>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15273.304116439042!2d81.4833768!3d16.8597591!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37b4b3ffffffff%3A0x2ad71378ab4d0898!2sSri%20Vasavi%20Engineering%20College%20and%20pharmacy!5e0!3m2!1sen!2sin!4v1604989948095!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: '15px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sri Vasavi Engineering College Location"
              ></iframe>
            </div>
            <div className="map-info">
              <p><strong>Address:</strong> Sri Vasavi Engineering College(A), Pedatadepalli, Tadepalligudem, Andhra Pradesh - 534101</p>
              <p><strong>Nearest Railway Station:</strong> Tadepalligudem (5 km)</p>
              <p><strong>Nearest Airport:</strong> Rajahmundry Airport (60 km)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;